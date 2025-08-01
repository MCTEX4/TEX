ServerEvents.recipes((event) => {
    const output = [
        'minecraft:flint_and_steel',
        
        'minecraft:stone_sword',
        'minecraft:stone_axe',
        'minecraft:stone_pickaxe',
        'minecraft:stone_hoe',
        'minecraft:stone_shovel',

        'minecraft:iron_sword',
        'minecraft:iron_axe',
        'minecraft:iron_pickaxe',
        'minecraft:iron_hoe',
        'minecraft:iron_shovel',

        'twilightforest:ironwood_sword',
        'twilightforest:ironwood_axe',
        'twilightforest:ironwood_pickaxe',
        'twilightforest:ironwood_hoe',
        'twilightforest:ironwood_shovel',

        'twilightforest:steeleaf_sword',
        'twilightforest:steeleaf_axe',
        'twilightforest:steeleaf_pickaxe',
        'twilightforest:steeleaf_hoe',
        'twilightforest:steeleaf_shovel',

        'twilightforest:knightmetal_sword',
        'twilightforest:knightmetal_axe',
        'twilightforest:knightmetal_pickaxe',

        'minecraft:diamond_sword',
        'minecraft:diamond_axe',
        'minecraft:diamond_pickaxe',
        'minecraft:diamond_hoe',
        'minecraft:diamond_shovel',

        'ae2:certus_quartz_sword',
        'ae2:certus_quartz_axe',
        'ae2:certus_quartz_pickaxe',
        'ae2:certus_quartz_hoe',
        'ae2:certus_quartz_shovel',

        'ae2:nether_quartz_sword',
        'ae2:nether_quartz_axe',
        'ae2:nether_quartz_pickaxe',
        'ae2:nether_quartz_hoe',
        'ae2:nether_quartz_shovel',

        'occultism:iesnium_pickaxe'
    ]


    output.forEach(recipe => {
        event.remove({output: recipe})
    })
});