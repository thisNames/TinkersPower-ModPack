ServerEvents.recipes(event =>
{
    const _this = id => "resonant_synthesis:" + id;
    const _deep = id => "deeperdarker:" + id;

    // 彼岸升级：锻造模板
    event.replaceInput(_this("otherside_upgrade_smithing_template"), _deep("sculk_stone_bricks"), _this("deeper_mechanism"));
});
