ServerEvents.recipes(event => {
    const prefix = 'gribtweaks:enigmaticlegacy/shapeless/';
    const recipes = [
        {
            output: '3x enigmaticlegacy:etherium_ingot',
            inputs: [
                'enigmaticlegacy:etherium_ingot', 
                'gribtweaks:oblivion_ingot'
            ],
            id: `${prefix}dlg_etherium_ingot`
        }
    ];

    recipes.forEach((recipe) => {
        event.shapeless(recipe.output, recipe.inputs).id(recipe.id);
    });
});
