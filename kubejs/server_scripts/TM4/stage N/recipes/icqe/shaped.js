ServerEvents.recipes(event => {
    const prefix = 'gribtweaks:icqe/shaped/';
    const recipes = [
        {
            output: 'icqe:elite_machine_block',
            pattern: ['EBA', 'DCD', 'ABE'],
            key: {
                A: 'gribtweaks:quantum_circuit',
                B: 'gribtweaks:iridium_ore',
                C: 'ftbic:advanced_machine_block',
                D: 'gribtweaks:dense_carbon_plate',
                E: 'gribtweaks:astral_ingot'
            },
            id: `${prefix}elite_machine_block`
        },
        {
            output: 'icqe:converter',
            pattern: ['ABA', 'CDC', 'EFE'],
            key: {
                A: 'ftbic:advanced_circuit',
                B: 'ftbic:basic_generator',
                C: 'ftbic:hv_cable',
                D: 'ftbic:machine_block',
                E: 'gribtweaks:component_base',
                F: 'ftbic:mv_battery_box'
            },
            id: `${prefix}converter`
        },
    ];
recipes.forEach((recipe) => {
        event.shaped(recipe.output, recipe.pattern, recipe.key).id(recipe.id);
    });
    
});