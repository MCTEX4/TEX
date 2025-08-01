LootJS.modifiers(event => {
    event.addBlockLootModifier('gribtweaks:elemental_fragments_block')
    .removeLoot('gribtweaks:elemental_fragments_block')
    .addWeightedLoot(
        [1, 6],
    [
        Item.of('gribtweaks:void_fragment').withChance(75), 
        Item.of('gribtweaks:air_fragment').withChance(75), 
        Item.of('gribtweaks:fire_fragment').withChance(75), 
        Item.of('gribtweaks:water_fragment').withChance(75), 
        Item.of('gribtweaks:earth_fragment').withChance(75), 
        Item.of('gribtweaks:elemental_fragment').withChance(20)
    ]
    )
    .randomChanceWithEnchantment('minecraft:silk_touch', [0, 1])
    .removeLoot(Ingredient.all)
    .addLoot('gribtweaks:elemental_fragments_block')

    event.addBlockLootModifier('gribtweaks:blaze_cell')
    .removeLoot('gribtweaks:blaze_cell')
})