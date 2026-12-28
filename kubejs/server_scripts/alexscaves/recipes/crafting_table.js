ServerEvents.recipes(event =>
{
    const _this = id => "alexscaves:" + id;

    // 灭绝长矛
    event.replaceInput({ output: _this("extinction_spear") }, _this("limestone_spear"), _this("heavy_bone"));
});
