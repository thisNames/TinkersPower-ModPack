// 滚压
ServerEvents.recipes(event =>
{
    const _this = id => "create:" + id;
    const _mc = id => "minecraft:" + id;
    const _biom = id => "biomesoplenty:" + id;

    // 经验块
    createPressing(event, _mc("experience_bottle"), _this("experience_nugget"));

    // 玫瑰石英
    createPressing(event, _biom("rose_quartz_chunk"), _this("rose_quartz"));
});
