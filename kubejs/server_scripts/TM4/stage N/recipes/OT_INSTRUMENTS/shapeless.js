ServerEvents.recipes(event => {
    const prefix = 'gribtweaks:instruments/shapeless/';
    const recipes = [
        {
            output: 'minecraft:flint_and_steel',
            inputs: [
                'gribtweaks:stone_stick', 
                'minecraft:flint',
                'ftbic:coal_ball'
            ],
            id: `${prefix}flint_and_steel`
        },
    ];

    recipes.forEach((recipe) => {
        event.shapeless(recipe.output, recipe.inputs).id(recipe.id);
    });
});
