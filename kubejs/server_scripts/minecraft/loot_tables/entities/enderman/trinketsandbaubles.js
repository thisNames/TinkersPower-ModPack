ServerEvents.entityLootTables(event =>
{
    event.modifyEntity("minecraft:enderman", loot =>
    {
        loot.addPool(pool =>
        {
            pool.killedByPlayer();

            pool.addEmpty(95)
            pool.addItem("xat:ender_tiara")
                .weight(5)
                .count(1);
        });
    });
});
