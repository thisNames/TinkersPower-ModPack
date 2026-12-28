ServerEvents.entityLootTables(event =>
{
    event.modifyEntity("minecraft:blaze", loot =>
    {
        loot.addPool(pool =>
        {
            pool.killedByPlayer();

            pool.addEmpty(95);
            pool.addItem("bountifulbaubles:blaze_heart").weight(5).count(1);
        });
    });
});
