ServerEvents.entityLootTables(event =>
{
    event.modifyEntity("minecraft:husk", loot =>
    {
        loot.addPool(pool =>
        {
            pool.killedByPlayer();

            pool.addEmpty(92);
            pool.addItem("bountifulbaubles:apple").weight(8).count(1);
        });

        loot.addPool(pool =>
        {
            pool.addFunction({
                function: "minecraft:set_nbt",
                tag: JSON.stringify({
                    display: {
                        Lore: [
                            JSON.stringify({
                                translate: "loot.kubejs.tooltip.bountifulbaubles.apple_vow"
                            })
                        ]
                    },
                    tool_quality: 31
                })
            });

            pool.killedByPlayer();

            pool.addEmpty(95);
            pool.addItem("bountifulbaubles:apple")
                .weight(5)
                .count(1)
                .name(Text.translatable("loot.kubejs.tooltip.bountifulbaubles.apple"));
        });
    });
});
