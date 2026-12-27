StartupEvents.registry("potion", event =>
{
    const $PotionBuilder = Java.loadClass("dev.latvian.mods.kubejs.misc.PotionBuilder");
    const _idb = id => "elementcombat:" + id;

    // 能力效果
    [
        // "fire_attack",
        // "ice_attack",
        // "lightning_attack",
        "blaze",
        "frozen",
        "shocked"
    ].forEach(effect =>
    {
        let baseEffect = _idb(effect);
        let long = _idb("long_" + effect);
        let strong = _idb("strong_" + effect);

        // 基础
        event.createCustom(baseEffect, () =>
        {
            return new $PotionBuilder(baseEffect)
                .effect(baseEffect, 1200, 0)
                .createObject();
        });

        // 时长
        event.createCustom(long, () =>
        {
            return new $PotionBuilder(baseEffect)
                .effect(baseEffect, 2400, 0)
                .createObject();
        });

        // 升级
        event.createCustom(strong, () =>
        {
            return new $PotionBuilder(baseEffect)
                .effect(baseEffect, 600, 1)
                .createObject();
        });
    });
});

MoreJSEvents.registerPotionBrewing(event =>
{
    // 火
    event.addPotionBrewing("iceandfire:fire_dragon_heart", "potioncore:magic_focus", "elementcombat:fire_attack");
    // 火：时长
    event.addPotionBrewing("xat:glowing_powder", "elementcombat:fire_attack", "elementcombat:long_fire_attack");
    // 火：等级
    event.addPotionBrewing("iceandfire:fire_lily", "elementcombat:fire_attack", "elementcombat:strong_fire_attack");

    // 冰
    event.addPotionBrewing("iceandfire:ice_dragon_heart", "potioncore:magic_focus", "elementcombat:ice_attack");
    // 冰：时长
    event.addPotionBrewing("xat:glowing_powder", "elementcombat:ice_attack", "elementcombat:long_ice_attack");
    // 冰：等级
    event.addPotionBrewing("iceandfire:frost_lily", "elementcombat:ice_attack", "elementcombat:strong_ice_attack");

    // 电
    event.addPotionBrewing("iceandfire:lightning_dragon_heart", "potioncore:magic_focus", "elementcombat:lightning_attack");
    // 电：时长
    event.addPotionBrewing("xat:glowing_powder", "elementcombat:lightning_attack", "elementcombat:long_lightning_attack");
    // 电：等级
    event.addPotionBrewing("iceandfire:lightning_lily", "elementcombat:lightning_attack", "elementcombat:strong_lightning_attack");

    // 烈焰
    event.addPotionBrewing("iceandfire:fire_dragon_blood", "potioncore:rust", "elementcombat:blaze");
    // 烈焰：时长
    event.addPotionBrewing("minecraft:redstone", "elementcombat:blaze", "elementcombat:long_blaze");
    // 烈焰：等级
    event.addPotionBrewing("minecraft:glowstone_dust", "elementcombat:blaze", "elementcombat:strong_blaze");

    // 冰封
    event.addPotionBrewing("iceandfire:ice_dragon_blood", "potioncore:rust", "elementcombat:frozen");
    // 冰封：时长
    event.addPotionBrewing("minecraft:redstone", "elementcombat:frozen", "elementcombat:long_frozen");
    // 冰封：等级
    event.addPotionBrewing("minecraft:glowstone_dust", "elementcombat:frozen", "elementcombat:strong_frozen");

    // 感电
    event.addPotionBrewing("iceandfire:lightning_dragon_blood", "potioncore:rust", "elementcombat:shocked");
    // 感电：时长
    event.addPotionBrewing("minecraft:redstone", "elementcombat:shocked", "elementcombat:long_shocked");
    // 感电：等级
    event.addPotionBrewing("minecraft:glowstone_dust", "elementcombat:shocked", "elementcombat:strong_shocked");
});
