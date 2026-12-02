const db = require('./db');
require('./auth');
require('./economy');
require('./vehicles');
require('./admin');
require('./chat');
require('./factions');
require('./menu');
require('./menu_settings');
require('./inventory');
require('./vehiclekeys');
require('./jobs');
require('./blips');
require('./bank');
require('./clothes');
require('./weapons');
require('./spawn');
require('./death');
require('./autoshop');
require('./voice');
require('./demorgan');
// Р СћР С•РЎвЂЎР С”Р В° РЎРѓР С—Р В°Р Р†Р Р…Р В° (Р Р†Р С•Р В·Р В»Р Вµ Р В°РЎРЊРЎР‚Р С•Р С—Р С•РЎР‚РЎвЂљР В° Р вЂєР С•РЎРѓ-Р РЋР В°Р Р…РЎвЂљР С•РЎРѓР В°)
const spawnPos = new mp.Vector3(-1037.7, -2737.8, 20.1);

// Р РЋРЎР‚Р В°Р В±Р В°РЎвЂљРЎвЂ№Р Р†Р В°Р ВµРЎвЂљ Р С—РЎР‚Р С‘ Р В·Р В°РЎвЂ¦Р С•Р Т‘Р Вµ Р С‘Р С–РЎР‚Р С•Р С”Р В° Р Р…Р В° РЎРѓР ВµРЎР‚Р Р†Р ВµРЎР‚
mp.events.add('playerJoin', (player) => {
    player.model = mp.joaat('mp_m_freemode_01');
    player.position = spawnPos;
    // РњРµРЅСЋ СЃРїР°РІРЅР° РѕС‚РєСЂРѕРµС‚СЃСЏ РїРѕСЃР»Рµ Р°РІС‚РѕСЂРёР·Р°С†РёРё С‡РµСЂРµР· openSpawnMenu
});

// Р РЋР С—Р В°Р Р†Р Р… Р СР В°РЎв‚¬Р С‘Р Р…РЎвЂ№: /veh sultan
mp.events.addCommand('veh', (player, fullText, modelName) => {
    if (Number(player.adminLevel || 0) < 1) { player.outputChatBox('!{#ef4444}[Р”РѕСЃС‚СѓРї] РљРѕРјР°РЅРґР° РґРѕСЃС‚СѓРїРЅР° СЃ 1-РіРѕ СѓСЂРѕРІРЅСЏ Р°РґРјРёРЅРёСЃС‚СЂР°С†РёРё.'); return; }
    if (!modelName) {
        return player.outputChatBox('!{#FF0000}Р ВРЎРѓР С—Р С•Р В»РЎРЉР В·Р С•Р Р†Р В°Р Р…Р С‘Р Вµ: /veh [Р Р…Р В°Р В·Р Р†Р В°Р Р…Р С‘Р Вµ_Р СР В°РЎв‚¬Р С‘Р Р…РЎвЂ№]');
    }

    const pos = player.position;
    const veh = mp.vehicles.new(mp.joaat(modelName), new mp.Vector3(pos.x + 2, pos.y, pos.z));
    player.putIntoVehicle(veh, 0); // Р РЋР В°Р В¶Р В°Р ВµР С Р В·Р В° РЎР‚РЎС“Р В»РЎРЉ (Р СР ВµРЎРѓРЎвЂљР С• 0)
    player.outputChatBox(`!{#00FF00}Р вЂ”Р В°РЎРѓР С—Р В°Р Р†Р Р…Р ВµР Р…Р В° Р СР В°РЎв‚¬Р С‘Р Р…Р В°: ${modelName}`);
});

// Р СџР С•Р В»РЎС“РЎвЂЎР ВµР Р…Р С‘Р Вµ РЎвЂљР ВµР С”РЎС“РЎвЂ°Р С‘РЎвЂ¦ Р С”Р С•Р С•РЎР‚Р Т‘Р С‘Р Р…Р В°РЎвЂљ: /pos
mp.events.addCommand('pos', (player) => {
    if (Number(player.adminLevel || 0) < 1) { player.outputChatBox('!{#ef4444}[Р”РѕСЃС‚СѓРї] РљРѕРјР°РЅРґР° РґРѕСЃС‚СѓРїРЅР° СЃ 1-РіРѕ СѓСЂРѕРІРЅСЏ Р°РґРјРёРЅРёСЃС‚СЂР°С†РёРё.'); return; }
    const pos = player.position;
    const heading = player.heading;
    const text = `X: ${pos.x.toFixed(2)}, Y: ${pos.y.toFixed(2)}, Z: ${pos.z.toFixed(2)}, H: ${heading.toFixed(2)}`;

    player.outputChatBox(`!{#FFD700}[Р С™Р С•Р С•РЎР‚Р Т‘Р С‘Р Р…Р В°РЎвЂљРЎвЂ№] ${text}`);
    console.log(`[POS] ${player.name}: ${text}`); // Р вЂќРЎС“Р В±Р В»Р С‘РЎР‚РЎС“Р ВµР С Р Р† Р С”Р С•Р Р…РЎРѓР С•Р В»РЎРЉ РЎРѓР ВµРЎР‚Р Р†Р ВµРЎР‚Р В°, РЎвЂЎРЎвЂљР С•Р В±РЎвЂ№ РЎС“Р Т‘Р С•Р В±Р Р…Р С• Р С”Р С•Р С—Р С‘РЎР‚Р С•Р Р†Р В°РЎвЂљРЎРЉ
});

// РўРµР»РµРїРѕСЂС‚ РїРѕ РєРѕРѕСЂРґРёРЅР°С‚Р°Рј (РґР»СЏ tpm)
mp.events.add('server:tpToCoords', (player, x, y, z) => {
    if (!player.adminLevel || player.adminLevel < 2) return;
    player.position = new mp.Vector3(x, y, z);
    player.outputChatBox('!{#10b981}[Admin] РўРµР»РµРїРѕСЂС‚ РЅР° РјРµС‚РєСѓ РІС‹РїРѕР»РЅРµРЅ.');
});



require('./admin_extra');

