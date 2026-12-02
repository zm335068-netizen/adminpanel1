const db = require('./db');

const DEFAULTS = {
    speedometerStyle: 1
};

let tablePromise = null;

async function ensureTable() {
    if (!tablePromise) {
        tablePromise = db.query(`
            CREATE TABLE IF NOT EXISTS player_menu_settings (
                account_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
                settings LONGTEXT NOT NULL,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                    ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        `).catch(err => {
            tablePromise = null;
            throw err;
        });
    }
    return tablePromise;
}

function parseSettings(value) {
    try {
        const parsed = typeof value === 'string' ? JSON.parse(value) : value;
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
        return parsed;
    } catch (_) {
        return {};
    }
}

function sendSettings(player, settings) {
    player.call('client:setMenuSettings', [JSON.stringify(settings)]);
}

mp.events.add('server:getMenuSettings', async player => {
    if (!player || !player.accountId) return;

    try {
        await ensureTable();

        const [rows] = await db.query(
            'SELECT settings FROM player_menu_settings WHERE account_id = ? LIMIT 1',
            [player.accountId]
        );

        const saved = rows && rows[0] ? parseSettings(rows[0].settings) : {};
        const settings = { ...DEFAULTS, ...saved };

        player.menuSettings = settings;
        sendSettings(player, settings);
    } catch (err) {
        console.error('[MENU SETTINGS] Load error:', err);
        sendSettings(player, DEFAULTS);
    }
});

mp.events.add('server:saveMenuSetting', async (player, key, value) => {
    if (!player || !player.accountId || typeof key !== 'string') return;
    if (!/^[a-zA-Z][a-zA-Z0-9_-]{0,31}$/.test(key)) return;

    if (key === 'speedometerStyle') {
        value = Number(value);
        if (!Number.isInteger(value) || value < 1 || value > 6) return;
    } else if (typeof value !== 'boolean') {
        return;
    }

    try {
        await ensureTable();

        const settings = {
            ...DEFAULTS,
            ...(player.menuSettings || {}),
            [key]: value
        };

        await db.query(
            `INSERT INTO player_menu_settings (account_id, settings)
             VALUES (?, ?)
             ON DUPLICATE KEY UPDATE settings = VALUES(settings)`,
            [player.accountId, JSON.stringify(settings)]
        );

        player.menuSettings = settings;
        sendSettings(player, settings);
    } catch (err) {
        console.error('[MENU SETTINGS] Save error:', err);
        player.call('client:menuNotify', ['error', 'Не удалось сохранить настройку.']);
    }
});