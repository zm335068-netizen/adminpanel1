const db = require('./db');
const { changeMoney } = require('./economy');

const SALON_POS = new mp.Vector3(-56.8, -1096.6, 26.4);
const SPAWN_POS = new mp.Vector3(-45.5, -1104.2, 26.4);

const CATALOG = [
    { model: 'blista', name: 'Dinka Blista', price: 8500, speed: 155, cat: 'Эконом' },
    { model: 'sultan', name: 'Karin Sultan', price: 24000, speed: 190, cat: 'Спорт' },
    { model: 'elegy', name: 'Annis Elegy RH8', price: 45000, speed: 215, cat: 'Спорт' },
    { model: 'schafter2', name: 'Benefactor Schafter', price: 62000, speed: 205, cat: 'Бизнес' },
    { model: 'comet2', name: 'Pfister Comet', price: 95000, speed: 230, cat: 'Спорт' },
    { model: 'adder', name: 'Truffade Adder', price: 250000, speed: 260, cat: 'Суперкар' }
];

function genPlate(accountId) {
    const num = Math.floor(100 + Math.random() * 900);
    return `RP${accountId}${num}`.slice(0, 8);
}

// Включение / выключение двигателя (клавиша B)
// VEHICLE_KEYS_SYSTEM_V2
const vehicleKeysReady = db.query(`
    CREATE TABLE IF NOT EXISTS vehicle_keys (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
        vehicle_id BIGINT UNSIGNED NOT NULL,
        account_id BIGINT UNSIGNED NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (id),
        UNIQUE KEY uq_vehicle_account (vehicle_id, account_id),
        INDEX idx_vehicle_keys_account (account_id)
    )
`);

function isVehicleOwner(veh, player) {
    return !!veh && veh.ownerId != null &&
        Number(veh.ownerId) === Number(player.accountId);
}

function hasVehicleAccess(veh, player) {
    return isVehicleOwner(veh, player) ||
        !!(veh && Array.isArray(veh.keyAccountIds) &&
        veh.keyAccountIds.some(id => Number(id) === Number(player.accountId)));
}

function findNearbyVehicle(player, radius = 5) {
    if (player.vehicle && mp.vehicles.exists(player.vehicle)) return player.vehicle;

    let found = null;
    let nearest = radius;
    mp.vehicles.forEachInRange(player.position, radius, veh => {
        if (veh.dimension !== player.dimension) return;
        const distance = veh.dist(player.position);
        if (distance <= nearest) {
            nearest = distance;
            found = veh;
        }
    });
    return found;
}

function checkVehicleAccess(player, veh) {
    if (!veh || !mp.vehicles.exists(veh)) return false;
    if (hasVehicleAccess(veh, player)) return true;
    player.outputChatBox('!{#ef4444}[Авто] У вас нет ключа от этого транспорта.');
    return false;
}

mp.events.add('server:toggleEngine', player => {
    const veh = player.vehicle;
    if (!veh) {
        console.log('[Engine] No vehicle');
        return;
    }
    if (player.seat !== 0) {
        console.log('[Engine] Not in driver seat, seat:', player.seat);
        return;
    }
    const hasAccess = checkVehicleAccess(player, veh);
    console.log('[Engine] Vehicle:', veh.vehName || veh.model, 'ownerId:', veh.ownerId, 'player.accountId:', player.accountId, 'keyAccountIds:', veh.keyAccountIds, 'hasAccess:', hasAccess);
    if (!hasAccess) return;
    veh.engine = !veh.engine;
    console.log('[Engine] Toggled engine to:', veh.engine);
});

mp.events.add('server:toggleLock', player => {
    const veh = findNearbyVehicle(player);
    if (!veh) return;
    if (!checkVehicleAccess(player, veh)) return;
    veh.locked = !veh.locked;
});

mp.events.add('server:toggleTrunk', player => {
    const veh = findNearbyVehicle(player);
    if (!veh) return;
    if (!isVehicleOwner(veh, player)) {
        return player.outputChatBox('!{#ef4444}[Авто] Багажник доступен только владельцу.');
    }
    if (veh.getDoorAngleRatio(5) === 0) veh.setDoorOpen(5, false, false);
    else veh.setDoorShut(5, false);
});

mp.events.add('server:toggleHood', player => {
    const veh = findNearbyVehicle(player);
    if (!veh || !checkVehicleAccess(player, veh)) return;
    if (veh.getDoorAngleRatio(4) === 0) veh.setDoorOpen(4, false, false);
    else veh.setDoorShut(4, false);
});

mp.events.add('server:toggleDoors', player => {
    const veh = findNearbyVehicle(player);
    if (!veh || !checkVehicleAccess(player, veh)) return;
    const closed = [0, 1, 2, 3].every(d => veh.getDoorAngleRatio(d) === 0);
    [0, 1, 2, 3].forEach(d => {
        if (closed) veh.setDoorOpen(d, false, false);
        else veh.setDoorShut(d, false);
    });
});

mp.events.add('server:toggleWindows', player => {
    const veh = findNearbyVehicle(player);
    if (!veh || !checkVehicleAccess(player, veh)) return;
    const intact = [0, 1, 2, 3].some(d => veh.isWindowIntact(d));
    [0, 1, 2, 3].forEach(d => {
        if (intact) veh.rollDownWindow(d);
        else veh.rollUpWindow(d);
    });
});

mp.events.add('server:toggleLights', player => {
    const veh = player.vehicle;
    if (!veh || player.seat !== 0 || !checkVehicleAccess(player, veh)) return;
    const state = veh.getLightsState();
    veh.setLights(state.highOn ? 0 : 2);
});

mp.events.add('server:toggleCruise', player => {
    player.outputChatBox('[Авто] Круиз-контроль скоро будет доступен.');
});

async function spawnPlayerVehicles(player) {
    if (!player.accountId) return;
    await vehicleKeysReady;
    player.personalVehicles = [];

    const [rows] = await db.query('SELECT * FROM vehicles WHERE account_id = ?', [player.accountId]);
    for (const row of rows) {
        const [r, g, b] = (row.color || '0,0,0').split(',').map(Number);
        const veh = mp.vehicles.new(mp.joaat(row.model), new mp.Vector3(row.pos_x, row.pos_y, row.pos_z), {
            heading: row.heading || 0,
            numberPlate: row.plate,
            locked: true,
            engine: false
        });
        veh.setColorRGB(r || 0, g || 0, b || 0, r || 0, g || 0, b || 0);
        veh.ownerId = player.accountId;
        veh.dbId = row.id;
        veh.vehName = row.name;

        const [keyRows] = await db.query(
            'SELECT account_id FROM vehicle_keys WHERE vehicle_id = ?',
            [row.id]
        );
        veh.keyAccountIds = keyRows.map(x => Number(x.account_id));
        player.personalVehicles.push(veh);
    }
}

mp.events.add('server:buyVehicle', async (player, model, colorRgb) => {
    if (!player.accountId) return;
    const car = CATALOG.find((c) => c.model === model);
    if (!car) return;

    const money = player.getVariable('money') || 0;
    if (money < car.price) {
        return player.outputChatBox(`!{#ef4444}[Автосалон] Недостаточно средств! Нужно $${car.price.toLocaleString('ru-RU')}.`);
    }

    await changeMoney(player, -car.price);
    const plate = genPlate(player.accountId);
    const color = colorRgb || '225,29,72';

    const [res] = await db.query(
        'INSERT INTO vehicles (account_id, model, name, plate, color, pos_x, pos_y, pos_z, heading) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [player.accountId, car.model, car.name, plate, color, SPAWN_POS.x, SPAWN_POS.y, SPAWN_POS.z, 70.0]
    );

    const [r, g, b] = color.split(',').map(Number);
    const veh = mp.vehicles.new(mp.joaat(car.model), SPAWN_POS, {
        heading: 70.0,
        numberPlate: plate,
        locked: false,
        engine: true
    });
    veh.setColorRGB(r, g, b, r, g, b);
    veh.ownerId = player.accountId;
    veh.dbId = res.insertId;
    veh.vehName = car.name;

    if (!player.personalVehicles) player.personalVehicles = [];
    player.personalVehicles.push(veh);

    player.call('client:closeSalon');
    player.putIntoVehicle(veh, 0);
    player.outputChatBox(`!{#10b981}[Автосалон] Поздравляем с покупкой ${car.name} (${plate})! Используйте /park для сохранения парковки.`);
});

// Сохранить парковку
mp.events.addCommand('park', async (player) => {
    if (Number(player.adminLevel || 0) < 1) { player.outputChatBox('!{#ef4444}[Доступ] Команда доступна с 1-го уровня администрации.'); return; }
    const veh = player.vehicle;
    if (!veh || veh.ownerId !== player.accountId) {
        return player.outputChatBox('!{#ef4444}[Транспорт] Вы должны находиться в своём личном автомобиле.');
    }

    const pos = veh.position;
    await db.query(
        'UPDATE vehicles SET pos_x = ?, pos_y = ?, pos_z = ?, heading = ? WHERE id = ?',
        [pos.x, pos.y, pos.z, veh.heading, veh.dbId]
    );
    player.outputChatBox('!{#10b981}[Транспорт] Место парковки успешно сохранено.');
});

mp.events.addCommand('tpsalon', (player) => {
    if (Number(player.adminLevel || 0) < 1) { player.outputChatBox('!{#ef4444}[Доступ] Команда доступна с 1-го уровня администрации.'); return; }
    player.dimension = 0;
    player.position = new mp.Vector3(-56.8, -1093.0, 26.4);
    player.outputChatBox('!{#10b981}[Телепорт] Вы у входа в автосалон.');
});

mp.events.add('playerQuit', (player) => {
    if (player.personalVehicles) {
        player.personalVehicles.forEach((v) => {
            if (mp.vehicles.exists(v)) v.destroy();
        });
    }
});

module.exports = { spawnPlayerVehicles };