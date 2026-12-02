const { FACTIONS, getRankName } = require('./factions');
const { changeMoney } = require('./economy');
const { addItem } = require('./inventory');
const db = require('./db');

const PROMOCODES = {
    START: { money: 5000, item: null, desc: '+$5,000 на счёт' },
    BONUS: { money: 2500, item: 'medkit', desc: '+$2,500 и Аптечка' }
};

const SHOP_ITEMS = [
    { key: 'burger', name: 'Бургер', icon: '🍔', price: 150, desc: 'Восстанавливает +25 HP' },
    { key: 'water', name: 'Бутылка воды', icon: '💧', price: 80, desc: 'Восстанавливает +10 HP' },
    { key: 'medkit', name: 'Аптечка', icon: '🩹', price: 500, desc: 'Полностью лечит до 100 HP' },
    { key: 'armour', name: 'Лёгкий бронежилет', icon: '🦺', price: 1500, desc: 'Восстанавливает 100% брони' },
    { key: 'repairkit', name: 'Ремкомплект', icon: '🔧', price: 800, desc: 'Чинит транспорт на месте' }
];

const ANIMATIONS = [
    { id: 'sit', name: 'Сесть на землю', dict: 'anim@heists@fleeca_bank@ig_7_jetski_owner', anim: 'owner_idle', flag: 1 },
    { id: 'dance', name: 'Танец', dict: 'anim@amb@nightclub@dancers@solomun_entourage@', anim: 'mi_dance_facedj_17_v1_female^1', flag: 1 },
    { id: 'salute', name: 'Воинское приветствие', dict: 'anim@mp_player_intincarsalutestd@ds@', anim: 'idle_a', flag: 49 },
    { id: 'handsup', name: 'Поднять руки', dict: 'missminuteman_1ig_2', anim: 'handsup_enter', flag: 50 },
    { id: 'crossarms', name: 'Скрестить руки', dict: 'amb@world_human_hang_out_street@female_arms_crossed@base', anim: 'base', flag: 49 },
    { id: 'pushups', name: 'Отжимания', dict: 'amb@world_human_push_ups@male@base', anim: 'base', flag: 1 },
    { id: 'clap', name: 'Аплодисменты', dict: 'amb@world_human_cheering@male_a', anim: 'base', flag: 49 },
    { id: 'facepalm', name: 'Фейспалм', dict: 'anim@mp_player_intupperface_palm', anim: 'idle_a', flag: 49 }
];

function sendMenuData(player) {
    if (!player.accountId) return;

    const fac = FACTIONS[player.factionId];
    const vehicles = [];
    if (player.jobVeh && mp.vehicles.exists(player.jobVeh)) {
        vehicles.push({ model: 'Rumpo (Служебный)', plate: player.jobVeh.numberPlate || 'DELIVERY', status: 'На линии' });
    }
    if (player.vehicle && player.vehicle !== player.jobVeh) {
        vehicles.push({ model: 'Текущий транспорт', plate: player.vehicle.numberPlate || 'RENT', status: 'Вы за рулём' });
    }

    const data = {
        name: player.name,
        staticId: player.accountId,
        id: player.id,
        money: player.getVariable('money') || 0,
        bank: player.getVariable('bank') || 0,
        hp: Math.round(player.health),
        armour: Math.round(player.armour),
        faction: fac ? fac.name : 'Безработный',
        rank: fac ? getRankName(player.factionId, player.factionRank) : 'Гражданин',
        adminLevel: player.adminLevel || 0,
        vehicles,
        properties: [],
        shop: SHOP_ITEMS,
        animations: ANIMATIONS.map(a => ({ id: a.id, name: a.name })),
        skills: [
            { title: 'Выносливость', rankText: '100%', cur: 100, max: 100 },
            { title: 'Сила', rankText: '25%', cur: 25, max: 100 },
            { title: 'Дыхание', rankText: '40%', cur: 40, max: 100 },
            { title: 'Вождение', rankText: '100%', cur: 100, max: 100 },
            { title: 'Стрельба', rankText: '62%', cur: 62, max: 100 },
            { title: 'Курьер доставки', rankText: '1 ранг', cur: 0, max: 100 },
            { title: 'Дальнобойщик', rankText: '1 ранг', cur: 0, max: 500 },
            { title: 'Механик', rankText: '1 ранг', cur: 0, max: 100 },
            { title: 'Инкассатор', rankText: '1 ранг', cur: 0, max: 120 },
            { title: 'Фермер', rankText: '1 ранг', cur: 0, max: 450 }
        ]
    };

    player.call('client:setMenuData', [JSON.stringify(data)]);
}

mp.events.add('server:getMenuData', (player) => sendMenuData(player));

// Промокоды
mp.events.add('server:redeemPromo', async (player, rawCode) => {
    if (!player.accountId || !rawCode) return;
    const code = rawCode.trim().toUpperCase();
    const promo = PROMOCODES[code];

    if (!promo) {
        return player.call('client:menuNotify', ['error', `Промокод "${code}" не найден.`]);
    }

    if (!player.usedPromos) player.usedPromos = new Set();
    if (player.usedPromos.has(code)) {
        return player.call('client:menuNotify', ['error', 'Вы уже активировали этот промокод.']);
    }

    await db.query(`
        CREATE TABLE IF NOT EXISTS player_promo_redemptions (
            account_id BIGINT UNSIGNED NOT NULL,
            promo_code VARCHAR(32) NOT NULL,
            redeemed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (account_id, promo_code)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    const [promoClaim] = await db.query(
        'INSERT IGNORE INTO player_promo_redemptions (account_id, promo_code) VALUES (?, ?)',
        [player.accountId, code]
    );

    if (!promoClaim || Number(promoClaim.affectedRows) !== 1) {
        return player.call('client:menuNotify', ['error', 'Вы уже активировали этот промокод.']);
    }

    player.usedPromos.add(code);
    if (promo.money) await changeMoney(player, promo.money);
    if (promo.item) await addItem(player, promo.item, 1);

    player.call('client:menuNotify', ['ok', `Промокод ${code} активирован: ${promo.desc}`]);
    sendMenuData(player);
});

// Покупка в магазине
mp.events.add('server:buyShopItem', async (player, itemKey) => {
    if (!player.accountId) return;
    const item = SHOP_ITEMS.find(i => i.key === itemKey);
    if (!item) return;

    const money = player.getVariable('money') || 0;
    if (money < item.price) {
        return player.call('client:menuNotify', ['error', `Недостаточно средств (нужно $${item.price}).`]);
    }

    await changeMoney(player, -item.price);
    await addItem(player, item.key, 1);
    player.call('client:menuNotify', ['ok', `Куплено: ${item.name} (-$${item.price}). Предмет в инвентаре.`]);
    sendMenuData(player);
});

// Анимации
mp.events.add('server:playAnim', (player, animId) => {
    const a = ANIMATIONS.find(x => x.id === animId);
    if (!a || player.vehicle) return;
    player.playAnimation(a.dict, a.anim, 1, a.flag);
    player.call('client:menuNotify', ['ok', `Анимация: ${a.name}`]);
});

mp.events.add('server:stopAnim', (player) => {
    player.stopAnimation();
    player.call('client:menuNotify', ['ok', 'Анимация остановлена.']);
});

// Обращения (репорт)
mp.events.add('server:sendReport', (player, text) => {
    if (!player.accountId || !text || typeof text !== 'string' || text.trim().length < 5) return;

    const cleanText = text.trim().slice(0, 1000);
    mp.events.call('server:admin:storeReport', player, cleanText);

    let adminsOnline = 0;
    mp.players.forEach((p) => {
        if (p.adminLevel && p.adminLevel >= 1) {
            p.outputChatBox(`!{#f59e0b}[РЕПОРТ] От ${player.name} [${player.id}]: !{#ffffff}${cleanText}`);
            adminsOnline++;
        }
    });

    const msg = adminsOnline > 0
        ? 'Обращение отправлено администрации!'
        : 'Обращение записано (администраторов сейчас нет в сети).';
    player.call('client:menuNotify', ['ok', msg]);
});
// Craft menu disabled.

