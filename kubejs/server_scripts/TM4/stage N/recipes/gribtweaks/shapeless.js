ServerEvents.recipes(event => {
    const prefix = 'gribtweaks:shapeless/';
    const recipes = [
        {
            output: 'gribtweaks:quantum_ingot',
            inputs: [
                'ftbic:iridium_alloy',
                '#forge:ingots/lead',
                '#forge:ingots/uranium',
                'ftbic:enderium_ingot',
                '#forge:ingots/iridium',
                '#forge:ingots/bronze',
                '#forge:ingots/tin',
                '#forge:ingots/aluminum',
                'ftbic:advanced_alloy'
            ],
            id: `${prefix}quantum_ingot`
        },
        {
            output: 'gribtweaks:purifying_soap',
            inputs: [
                'gribtweaks:arcane_crystal_dust',
                'occultism:tallow',
                'minecraft:slime_ball',
                'minecraft:prismarine_crystals',
                '#minecraft:flowers'
            ],
            id: `${prefix}purifying_soap`
        },
        {
            output: 'gribtweaks:corrupti_dust',
            inputs: [
                'gribtweaks:obsidian_ingot',
                'minecraft:blaze_powder',
                'minecraft:nether_wart',
                'gribtweaks:arcane_crystal_dust',
                'minecraft:ender_pearl'
            ],
            id: `${prefix}corrupti_dust`
        },
        {
            output: '4x gribtweaks:mundabitur_dust',
            inputs: [
                'gribtweaks:arcane_crystal_dust',
                'minecraft:redstone',
                'minecraft:blaze_powder',
                'minecraft:bone_meal',
                'minecraft:phantom_membrane',
                'minecraft:gunpowder'
            ],
            id: `${prefix}mundabitur_dust`
        },
        {
            output: 'gribtweaks:oblivion_ingot',
            inputs: ['4x gribtweaks:oblivion_powder'],
            id: `${prefix}oblivion_ingot`
        },
        {
            output: 'gribtweaks:compressed_phantom_membrane',
            inputs: [
                '9x minecraft:phantom_membrane'
            ],
            id: `${prefix}compressed_phantom_membrane`
        },
        {
            output: '9x minecraft:phantom_membrane',
            inputs: [ 'gribtweaks:compressed_phantom_membrane' ],
            id: `${prefix}phantom_membrane_of_compressed_verison`
        },
        {
            output: 'gribtweaks:triple_compressed_crafting_table',
            inputs: [
                '9x avaritia:double_compressed_crafting_table'
            ],
            id: `${prefix}triple_compressed_crafting_table`
        },
        {
            output: 'gribtweaks:quadruple_compressed_crafting_table',
            inputs: [
                '9x gribtweaks:triple_compressed_crafting_table'
            ],
            id: `${prefix}quadruple_compressed_crafting_table`
        },
        {
            output: 'gribtweaks:ultimate_ingot',
            inputs: [
                '9x gribtweaks:ultimate_nugget'
            ],
            id: `${prefix}ultimate_ingot_from_nuggets`
        },
        {
            output: '9x gribtweaks:ultimate_nugget',
            inputs: [ 'gribtweaks:ultimate_ingot' ],
            id: `${prefix}ultimate_nuggets_from_ingot`
        },
        {
            output: 'gribtweaks:ultimate_block',
            inputs: [
                '9x gribtweaks:ultimate_ingot'
            ],
            id: `${prefix}ultimate_block_from_ingots`
        },
        {
            output: '9x gribtweaks:ultimate_ingot',
            inputs: [ 'gribtweaks:ultimate_block' ],
            id: `${prefix}ultimate_ingots_from_block`
        },
        {
            output: '4x gribtweaks:ender_pearl_fragment',
            inputs: ['minecraft:ender_pearl' ],
            id: `${prefix}ender_pearl_fragment`
        },
        {
            output: 'gribtweaks:golden_feather',
            inputs: ['gribtweaks:deorum_ingot',
                    'minecraft:feather'
            ],
            id: `${prefix}golden_feather`
        },
        {
            output: 'gribtweaks:dark_nether_star_block',
            inputs: ['9x gribtweaks:dark_nether_star'],
            id: `${prefix}dark_nether_star_block_from_stars`
        },
        {
            output: '9x gribtweaks:dark_nether_star',
            inputs: ['gribtweaks:dark_nether_star_block'],
            id: `${prefix}dark_nether_star_from_block`
        },
        {
            output: 'gribtweaks:deorum_block',
            inputs: ['9x gribtweaks:deorum_ingot'],
            id: `${prefix}deorum_block_from_ingots`
        },
        {
            output: '9x gribtweaks:deorum_ingot',
            inputs: ['gribtweaks:deorum_block'],
            id: `${prefix}deorum_ingots_from_block`
        },
        {
            output: 'gribtweaks:deorum_ingot',
            inputs: ['9x gribtweaks:deorum_nugget'],
            id: `${prefix}deorum_ingot_from_nuggets`
        },
        {
            output: '9x gribtweaks:deorum_nugget',
            inputs: ['gribtweaks:deorum_ingot'],
            id: `${prefix}deorum_nuggets_from_ingot`
        },
    ]

    recipes.forEach((recipe) => {
        event.shapeless(recipe.output, recipe.inputs).id(recipe.id);
    });
})