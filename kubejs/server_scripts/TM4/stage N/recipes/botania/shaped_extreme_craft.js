ServerEvents.recipes(event => {
    const prefix = 'gribtweaks:botania/shaped_extreme_craft/';
    const recipes = [
        {
            pattern: [ 
                'ABBCBBA',
                'BKKMKKB',
                'BKEIEKB',
                'CJGFNJC',
                'BKHDHKB',
                'BKKLKKB',
                'ABBCBBA',
            ],   
            key: {
                A: Item.of('botania:elementium_block'),
                B: Item.of('botania:elementium_ingot'),
                C: Item.of('botania:elf_glass'),
                D: Item.of('botania:aura_ring_greater'),
                E: Item.of('create_sa:hydraulic_engine'), //'create_sa:hydraulic_engine''create_things_and_misc:vibration_mechanism'
                F: Item.of('gribtweaks:botany_catalyst'),
                G: Item.of('botanicadds:dreaming_pool'),
                H: Item.of('botania:terrasteel_block'),
                I: Item.of('botania:gaia_ingot'),
                J: Item.of('botania:mana_ring_greater'),
                K: Item.of('botania:life_essence'),
                L: Item.of('gribtweaks:terrasteel_potency'),
                M: Item.of('gribtweaks:elves_endowment'),
                N: Item.of('botania:fabulous_pool')
            },
            output: 'botanicalmachinery:mechanical_mana_pool',
            id: `${prefix}mechanical_mana_pool`
        },                       
        {
            pattern: [ 
                'ABBCBBA',
                'BKKMKKB',
                'BKEIEKB',
                'CJGFGJC',
                'BKHDHKB',
                'BKKLKKB',
                'ABBCBBA',
            ],   
            key: {
                A: Item.of('botania:elementium_block'),
                B: Item.of('botania:elementium_ingot'),
                C: Item.of('botania:elf_glass'),
                D: Item.of('botania:aura_ring_greater'),
                E: Item.of('botania:spark'),
                F: Item.of('gribtweaks:botany_catalyst'),
                G: Item.of('botania:terra_plate'),
                H: Item.of('botania:terrasteel_block'),
                I: Item.of('botania:gaia_ingot'),
                J: Item.of('botania:mana_ring_greater'),
                K: Item.of('botania:life_essence'),
                L: Item.of('gribtweaks:terrasteel_potency'),
                M: Item.of('gribtweaks:elves_endowment')
            },
            output: 'botanicalmachinery:industrial_agglomeration_factory',
            id: `${prefix}industrial_agglomeration_factory`
        }
    ];

    recipes.forEach((recipe) => {
        let constructed_recipe = {
            type: 'avaritia:shaped_extreme_craft',
            pattern: recipe.pattern,
            key: recipe.key,
            result: Ingredient.of(recipe.output).toJson()
        };
        event.custom(constructed_recipe).id(recipe.id);
    });
});
