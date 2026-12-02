const db = require('./db');
const { changeMoney } = require('./economy');
const vehicleCatalog = require('./vehicle_catalog.json');

const AUTOSHOP_POS = new mp.Vector3(-56.8, -1096.6, 26.4);
const SPAWN_POS = new mp.Vector3(-45.5, -1104.2, 26.4);

const CATEGORIES = [
    { id: 'economy', name: 'Эконом', minPrice: 50000, maxPrice: 150000 },
    { id: 'sedan', name: 'Седаны', minPrice: 150000, maxPrice: 400000 },
    { id: 'sport', name: 'Спорт', minPrice: 200000, maxPrice: 600000 },
    { id: 'super', name: 'Суперкары', minPrice: 600000, maxPrice: 2000000 },
    { id: 'suv', name: 'Внедорожники', minPrice: 180000, maxPrice: 800000 },
    { id: 'classic', name: 'Классика', minPrice: 100000, maxPrice: 500000 },
    { id: 'muscle', name: 'Маслкары', minPrice: 200000, maxPrice: 700000 },
    { id: 'offroad', name: 'Бездорожье', minPrice: 150000, maxPrice: 500000 },
    { id: 'bike', name: 'Мотоциклы', minPrice: 50000, maxPrice: 300000 },
    { id: 'utility', name: 'Спецтранспорт', minPrice: 30000, maxPrice: 200000 }
];

function calculatePrice(vehicle) {
    const accel = vehicle.acceleration || 5;
    const seats = vehicle.seats || 2;

    let basePrice = 100000;

    if (accel <= 3.5) basePrice = 800000;
    else if (accel <= 4.5) basePrice = 400000;
    else if (accel <= 5.5) basePrice = 200000;
    else if (accel <= 7) basePrice = 100000;
    else basePrice = 50000;

    if (seats >= 4) basePrice *= 1.2;
    if (vehicle.name && ['Truffade', 'Pegassi', 'Grotti', 'Overflod', 'Progen', 'Dewbauchee', 'Ocelot'].includes(vehicle.name)) {
        basePrice *= 1.5;
    }

    return Math.round(basePrice / 1000) * 1000;
}

function getCategory(vehicle) {
    const price = calculatePrice(vehicle);
    const accel = vehicle.acceleration || 5;
    const name = vehicle.name || '';
    const model = vehicle.model || '';

    if (['Truffade', 'Pegassi', 'Grotti', 'Overflod', 'Progen', 'Dewbauchee', 'Ocelot'].includes(name) && accel <= 4.5) {
        return 'super';
    }
    if (['Vapid', 'Bravado', 'Declasse', 'Imponte', 'Albany'].includes(name) && accel >= 5) {
        return 'muscle';
    }
    if (['BF', 'Nagasaki', 'Canis', 'Dundreary', 'Benefactor'].includes(name) && (model.toLowerCase().includes('truck') || model.toLowerCase().includes('pickup'))) {
        return 'utility';
    }
    if (['Bati', 'Akuma', 'Hexer', 'Double', 'Esskey', 'Manchez', 'Sanctus', 'Shotaro', 'Oppressor', 'Lectro', 'Raptor', 'Hakuchou', 'Nemesis', 'PCJ', 'Ruffian', 'Vader', 'Vortex', 'Wolfsbane', 'Zombie', 'Defiler', 'Diabolus', 'Faggio', 'Manchez', 'Ratbike', 'Sanchez', 'Sovereign', 'Thrust', 'Vindicator'].some(m => model.toLowerCase().includes(m.toLowerCase()))) {
        return 'bike';
    }
    if (['Sandking', 'Rebel', 'Trophy', 'Brawler', 'Dune', 'Guardian', 'Insurgent', 'Technical', 'Half', 'Kalahari', 'Mesa', 'Bison', 'Bobcat', 'Contender', 'Everon', 'Freecrawler', 'Hellion', 'Kamacho', 'Outlaw', 'Rancher', 'Rebla', 'Riata', 'Seminole', 'Toros', 'Vstr', 'Yosemite'].some(m => model.toLowerCase().includes(m.toLowerCase()))) {
        return 'offroad';
    }
    if (['ZType', 'Monroe', 'Stinger', 'GT500', 'Stirling', 'Mamba', 'Casco', 'Feltzer', 'Coquette', 'Rapid', 'Swinger', 'Torero', 'Turismo', 'Viseris', 'Z190', 'Jester', 'Coquette', 'Michelli', 'Toreador', 'Stafford', 'Deluxo', 'JB700', 'Cheetah', 'Infernus', 'Turismo'].some(m => model.toLowerCase().includes(m.toLowerCase()))) {
        return 'classic';
    }
    if (['Baller', 'Cavalcade', 'Dubsta', 'Gresley', 'Huntley', 'Landstalker', 'Patriot', 'Radius', 'Rocoto', 'Seminole', 'Serrano', 'XLS', 'Novak', 'Rebla', 'Toros', 'XLS', 'Kamacho'].some(m => model.toLowerCase().includes(m.toLowerCase()))) {
        return 'suv';
    }
    if (price >= 600000) return 'super';
    if (price >= 200000 && accel <= 5) return 'sport';
    if (price >= 150000) return 'sedan';
    return 'economy';
}

const CATALOG = vehicleCatalog.map((v, index) => {
    const price = calculatePrice(v);
    const category = getCategory(v);
    return {
        index,
        key: v.key,
        model: v.model,
        name: v.name,
        img: v.img,
        desc: v.desc,
        seats: v.seats,
        acceleration: v.acceleration,
        maxSpeed: v.maxSpeed,
        fuel: v.fuel,
        price,
        category
    };
}).sort((a, b) => a.price - b.price);

function genPlate(accountId) {
    const num = Math.floor(100 + Math.random() * 900);
    return `RP${accountId}${num}`.slice(0, 8);
}

mp.markers.new(1, new mp.Vector3(AUTOSHOP_POS.x, AUTOSHOP_POS.y, AUTOSHOP_POS.z - 1.0), 1.5, {
    color: [180, 95, 255, 180],
    visible: false
});

mp.labels.new('~p~Автосалон Plitkoklad~n~~w~Нажмите ~p~E~w~ чтобы открыть каталог', new mp.Vector3(AUTOSHOP_POS.x, AUTOSHOP_POS.y, AUTOSHOP_POS.z + 0.5), {
    los: true,
    font: 4,
    drawDistance: 15
});

mp.events.add('server:autoshop:open', (player) => {
    if (!player.accountId) return;
    if (player.dist(AUTOSHOP_POS) > 3.0) return;

    const money = player.getVariable('money') || 0;
    player.call('client:openAutoshop', [JSON.stringify({
        money,
        catalog: CATALOG,
        categories: CATEGORIES
    })]);
});

const purchaseProcessing = new Set();

// Хранилище активных тест-драйвов для очистки при выходе игрока
const activeTestDrives = new Map(); // accountId -> { vehicle, timeoutId }

mp.events.add('server:autoshop:buy', async (player, vehicleIndex, isOrg, colorIndex) => {
    if (!player.accountId) return;

    // Орг-покупка отключена — безопасно игнорируем флаг
    if (isOrg === 2) {
        return player.outputChatBox('!{#F59E0B}[Автосалон] Организационная покупка временно недоступна.');
    }

    const vehicle = CATALOG[vehicleIndex];
    if (!vehicle) return;

    const accountId = player.accountId;
    if (purchaseProcessing.has(accountId)) {
        return player.outputChatBox('!{#FF0000}[Автосалон] Подождите, предыдущая покупка обрабатывается.');
    }

    // Валидация индекса цвета
    const colors = [
        '0,0,0', '255,255,255', '255,0,0', '255,115,0', '240,240,0',
        '0,230,0', '0,205,255', '0,0,230', '190,60,165'
    ];
    if (typeof colorIndex !== 'number' || colorIndex < 0 || colorIndex >= colors.length) {
        colorIndex = 0;
    }

    purchaseProcessing.add(accountId);

    try {
        const currentMoney = Number(player.getVariable('money')) || 0;

        if (currentMoney < vehicle.price) {
            return player.outputChatBox(`!{#FF0000}[Автосалон] Недостаточно средств! Нужно $${vehicle.price.toLocaleString('ru-RU')}.`);
        }

        const moneyChanged = await changeMoney(player, -vehicle.price);

        if (!moneyChanged) {
            return player.outputChatBox('!{#FF0000}[Автосалон] Не удалось списать деньги.');
        }

        const plate = genPlate(player.accountId);
        const color = colors[colorIndex];

        const [res] = await db.query(
            'INSERT INTO vehicles (account_id, model, name, plate, color, pos_x, pos_y, pos_z, heading) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [player.accountId, vehicle.model, `${vehicle.name} ${vehicle.model}`, plate, color, SPAWN_POS.x, SPAWN_POS.y, SPAWN_POS.z, 70.0]
        );

        const [r, g, b] = color.split(',').map(Number);
        const veh = mp.vehicles.new(mp.joaat(vehicle.model), SPAWN_POS, {
            heading: 70.0,
            numberPlate: plate,
            locked: false,
            engine: true
        });

        // Проверка: модель должна создаться успешно (валидная модель в RAGE MP)
        if (!veh || !mp.vehicles.exists(veh)) {
            // Откат: возвращаем деньги и удаляем запись из БД
            await changeMoney(player, vehicle.price);
            await db.query('DELETE FROM vehicles WHERE id = ?', [res.insertId]);
            return player.outputChatBox('!{#FF0000}[Автосалон] Ошибка: модель транспорта недоступна в игре. Деньги возвращены.');
        }

        veh.setColorRGB(r, g, b, r, g, b);
        veh.ownerId = player.accountId;
        veh.dbId = res.insertId;
        veh.vehName = `${vehicle.name} ${vehicle.model}`;

        if (!player.personalVehicles) player.personalVehicles = [];
        player.personalVehicles.push(veh);

        player.call('client:closeAutoshop');
        player.putIntoVehicle(veh, 0);
        player.outputChatBox(`!{#00FF00}[Автосалон] Поздравляем с покупкой ${vehicle.name} ${vehicle.model} (${plate}) за $${vehicle.price.toLocaleString('ru-RU')}! Используйте /park для сохранения парковки.`);

    } catch (error) {
        console.error('[AutoShop] Ошибка покупки:', error);
        player.outputChatBox('!{#FF0000}[Автосалон] Ошибка обработки покупки. Обратитесь к администрации.');
    } finally {
        purchaseProcessing.delete(accountId);
    }
});

mp.events.add('server:autoshop:testDrive', async (player, vehicleIndex) => {
    if (!player.accountId) return;
    const vehicle = CATALOG[vehicleIndex];
    if (!vehicle) return;

    const veh = mp.vehicles.new(mp.joaat(vehicle.model), new mp.Vector3(-45.5, -1104.2, 26.4), {
        heading: 70.0,
        numberPlate: 'TEST',
        locked: false,
        engine: true
    });

    // Проверка: модель должна создаться успешно
    if (!veh || !mp.vehicles.exists(veh)) {
        if (mp.vehicles.exists(veh)) veh.destroy();
        return player.outputChatBox('!{#FF0000}[Автосалон] Ошибка: модель транспорта недоступна в игре.');
    }

    veh.setColorRGB(180, 95, 255, 180, 95, 255);

    player.putIntoVehicle(veh, 0);
    player.outputChatBox(`!{#00FF00}[Автосалон] Тест-драйв ${vehicle.name} ${vehicle.model} начался. Вернитесь в автосалон для завершения.`);

    const accountId = player.accountId;
    const timeoutId = setTimeout(() => {
        // Проверяем, что игрок всё ещё онлайн и валиден
        if (!mp.players.exists(player)) {
            // Игрок уже отключился — просто удаляем транспорт
            if (mp.vehicles.exists(veh)) veh.destroy();
            activeTestDrives.delete(accountId);
            return;
        }
        if (mp.vehicles.exists(veh)) {
            player.removeFromVehicle();
            veh.destroy();
            player.position = AUTOSHOP_POS;
            player.outputChatBox('!{#FF0000}[Автосалон] Тест-драйв завершён.');
        }
        activeTestDrives.delete(accountId);
    }, 60000);

    // Регистрируем тест-драйв для возможной очистки при выходе игрока
    activeTestDrives.set(accountId, { vehicle: veh, timeoutId });
});

// Очистка тест-драйва при выходе игрока
mp.events.add('playerQuit', (player, exitType, reason) => {
    if (!player.accountId) return;
    const testDrive = activeTestDrives.get(player.accountId);
    if (testDrive) {
        clearTimeout(testDrive.timeoutId);
        if (mp.vehicles.exists(testDrive.vehicle)) {
            testDrive.vehicle.destroy();
        }
        activeTestDrives.delete(player.accountId);
    }
});

module.exports = { CATALOG, CATEGORIES, calculatePrice };