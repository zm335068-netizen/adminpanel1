const db = require('./db');

const DEFAULT_POS = { x: -1037.7, y: -2737.8, z: 20.1, heading: 330 };

const SPAWN_POINTS = {
    rental: {
        name: 'Аренда авто',
        pos: new mp.Vector3(-1012.4, -2691.5, 13.9),
        heading: 60
    },
    factions: {
        1: new mp.Vector3(441.2, -981.9, 30.7),   // LSPD
        2: new mp.Vector3(136.1, -761.8, 45.7),   // FIB
        3: new mp.Vector3(298.6, -584.5, 43.2)    // EMS
    }
};

// Автосоздание таблицы для последней позиции, времени выхода и статуса смерти
db.query(`
    CREATE TABLE IF NOT EXISTS player_last_spawn (
        account_id INT PRIMARY KEY,
        x FLOAT NOT NULL,
        y FLOAT NOT NULL,
        z FLOAT NOT NULL,
        heading FLOAT DEFAULT 0,
        last_quit BIGINT DEFAULT 0,
        was_dead TINYINT(1) DEFAULT 0
    )
`).catch((err) => console.error('[SPAWN] Ошибка создания таблицы:', err));

function formatCooldown(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? `${m} мин. ${s} сек.` : `${s} сек.`;
}

// Сохраняем координаты, время выхода и статус «без сознания» при выходе
mp.events.add('playerQuit', async (player) => {
    if (!player.accountId) return;
    try {
        const pos = player.position;
        const heading = player.heading || 0;
        const wasDead = (player.isDead || player.health <= 0) ? 1 : 0;
        const now = Date.now();

        await db.query(
            `INSERT INTO player_last_spawn (account_id, x, y, z, heading, last_quit, was_dead)
             VALUES (?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
                x = VALUES(x),
                y = VALUES(y),
                z = VALUES(z),
                heading = VALUES(heading),
                last_quit = VALUES(last_quit),
                was_dead = VALUES(was_dead)`,
            [player.accountId, pos.x, pos.y, pos.z, heading, now, wasDead]
        );
    } catch (err) {
        console.error('[SPAWN] Ошибка сохранения позиции:', err);
    }
});

global.openSpawnMenu = async (player) => {
    if (!mp.players.exists(player) || !player.accountId) return;

    let lastPos = new mp.Vector3(DEFAULT_POS.x, DEFAULT_POS.y, DEFAULT_POS.z);
    let lastHeading = DEFAULT_POS.heading;
    let cooldownLeft = 0;
    let wasDead = false;

    try {
        const [rows] = await db.query(
            'SELECT x, y, z, heading, last_quit, was_dead FROM player_last_spawn WHERE account_id = ? LIMIT 1',
            [player.accountId]
        );

        if (rows.length > 0) {
            const r = rows[0];
            lastPos = new mp.Vector3(r.x, r.y, r.z);
            lastHeading = r.heading || 0;
            wasDead = Boolean(r.was_dead);

            if (r.last_quit > 0) {
                const elapsedSec = Math.floor((Date.now() - Number(r.last_quit)) / 1000);
                cooldownLeft = Math.max(0, 180 - elapsedSec); // КД 3 минуты после выхода
            }
        }
    } catch (err) {
        console.error('[SPAWN] Ошибка загрузки позиции:', err);
    }

    player.spawnState = {
        lastPos,
        lastHeading,
        cooldownEnd: Date.now() + cooldownLeft * 1000,
        wasDead
    };

    const data = {
        hasFamily: Boolean(player.familyId && player.familyHousePos),
        hasFaction: Boolean(player.factionId && player.factionId > 0),
        hasHouse: Boolean(player.houseId && player.housePos),
        cooldownLeft,
        wasDead
    };

    player.call('client:openSpawn', [JSON.stringify(data)]);
};

mp.events.add('server:selectSpawn', async (player, type) => {
    if (!player.accountId) return;
    const st = player.spawnState || {
        lastPos: new mp.Vector3(DEFAULT_POS.x, DEFAULT_POS.y, DEFAULT_POS.z),
        lastHeading: DEFAULT_POS.heading,
        cooldownEnd: 0,
        wasDead: false
    };

    // Ограничения для всех точек, кроме точки выхода
    if (type !== 'last') {
        if (st.wasDead) {
            return player.call('client:notify', [
                'error',
                'Спавн заблокирован',
                'Вы вышли из игры без сознания. Доступна только точка выхода.',
                4500
            ]);
        }

        const remSec = Math.ceil((st.cooldownEnd - Date.now()) / 1000);
        if (remSec > 0) {
            return player.call('client:notify', [
                'error',
                'Быстрый реконнект',
                `Эта точка будет доступна через ${formatCooldown(remSec)}`,
                4500
            ]);
        }
    }

    let targetPos = null;
    let heading = 0;
    let spawnTitle = '';

    if (type === 'last') {
        targetPos = st.lastPos;
        heading = st.lastHeading;
        spawnTitle = 'Точка выхода';
    } else if (type === 'rental') {
        targetPos = SPAWN_POINTS.rental.pos;
        heading = SPAWN_POINTS.rental.heading;
        spawnTitle = SPAWN_POINTS.rental.name;
    } else if (type === 'family') {
        if (!player.familyId || !player.familyHousePos) {
            return player.call('client:notify', ['error', 'Спавн недоступен', 'Вы не состоите в семье или у семьи нет дома.', 4500]);
        }
        targetPos = player.familyHousePos;
        spawnTitle = 'Дом семьи';
    } else if (type === 'faction') {
        if (!player.factionId || player.factionId <= 0) {
            return player.call('client:notify', ['error', 'Спавн недоступен', 'Вы не состоите во фракции.', 4500]);
        }
        targetPos = SPAWN_POINTS.factions[player.factionId] || st.lastPos;
        spawnTitle = 'Титул фракции';
    } else if (type === 'house') {
        if (!player.houseId || !player.housePos) {
            return player.call('client:notify', ['error', 'Спавн недоступен', 'У вас нет купленного личного дома.', 4500]);
        }
        targetPos = player.housePos;
        spawnTitle = 'Личный дом';
    } else {
        return;
    }

    player.spawn(targetPos);
    player.heading = heading;
    player.call('client:closeSpawn');

    // Если игрок вышел без сознания — возвращаем его в состояние смерти на месте выхода
    if (type === 'last' && st.wasDead) {
        await db.query('UPDATE player_last_spawn SET was_dead = 0 WHERE account_id = ?', [player.accountId]).catch(() => {});
        setTimeout(() => {
            if (mp.players.exists(player)) player.health = 0;
        }, 500);
        return;
    }

    player.call('client:notify', ['success', 'Plitkoklad RP', `Вы появились в точке: ${spawnTitle}`, 4500]);
});