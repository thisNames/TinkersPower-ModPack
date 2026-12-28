ServerEvents.entityLootTables(event =>
{
    event.modifyEntity("minecraft:stray", loot =>
    {
        loot.addPool(pool =>
        {
            pool.killedByPlayer();

            pool.addEmpty(95);
            pool.addItem("bountifulbaubles:ring_overclocking").weight(5).count(1);
        });

        loot.addPool(pool =>
        {
            pool.addFunction({
                function: "minecraft:set_nbt",
                tag: JSON.stringify({
                    display: {
                        Lore: [
                            JSON.stringify({
                                translate: "loot.kubejs.tooltip.bountifulbaubles.ring_overclocking_vow"
                            })
                        ]
                    },
                    tool_quality: 31
                })
            });

            pool.killedByPlayer();

            pool.addEmpty(88);
            pool.addItem("bountifulbaubles:ring_overclocking")
                .weight(12)
                .count(1)
                .name(Text.translatable("loot.kubejs.tooltip.bountifulbaubles.ring_overclocking"));
        });
    });
});
