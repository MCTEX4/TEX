ServerEvents.recipes((event) => {
    const prefix = 'gribtweaks:icqe/shaped_extreme_craft/';
    const recipes = [
        {
            pattern: [
                'ABABA',
                'CDEFC',
                'CGHGC',
                'CFIDC',
                'ABJBA'
            ],
            key: {
                A: Item.of('gribtweaks:dense_iridium_plate'),
                B: Item.of('gribtweaks:angel_ingot'),
                C: Item.of('ftbic:reinforced_glass'),
                D: Item.of('ftbic:enderium_gear'),
                E: Item.of('gribtweaks:super_alloy_processor'),
                F: Item.of('ftbic:iv_cable'),
                G: Item.of('gribtweaks:quantum_circuit'),
                H: Item.of('ftbic:advanced_machine_block'),
                I: Item.of('ftbic:ev_battery_box'),
                J: Item.of('gribtweaks:cable_coil')
            },
            result: 'icqe:molecular_transformer',
            id: `${prefix}molecular_transformer`
        },
    ];

    recipes.forEach((recipe) => {
        let constructed_recipe = {
            type: 'avaritia:shaped_extreme_craft',
            pattern: recipe.pattern,
            key: recipe.key,
            result: Item.of(recipe.result).toJson()
        };
        event.custom(constructed_recipe).id(recipe.id);
    });
});
