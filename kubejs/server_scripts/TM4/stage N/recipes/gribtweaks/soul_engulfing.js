ServerEvents.recipes(e => {
    const prefix = 'gribtweaks:soul_engulfing/'
    const recipes = [
        {
            input: {ingredient: {item: 'gribtweaks:dark_rune'},
            multiblock: {
                pattern: [
                    ['  ',' @ ','  '], 
                    ['DAD', 'A1A', 'DAD']
                ], 
            keys:{
                A: {block: 'spirit:soul_slate'}, 
                D: {block: 'gribtweaks:deorum_block'},
                1: {block: '#minecraft:soul_fire_base_blocks'}
            }}},
            duration: 25,
            destroysStructure: false,
            outputItem: 'gribtweaks:dark_matter',
            id: `${prefix}dark_matter`
        }
    ]

    recipes.forEach(recipe => {
        e.custom({
            type:"spirit:soul_engulfing",
            input: recipe.input,
            ingredient: recipe.ingredient,
            multiblock: recipe.multiblock,
            pattern: recipe.pattern,
            keys: recipe.keys,
            duration: recipe.duration,
            destroysStructure: recipe.destroysStructure,
            outputItem: recipe.outputItem
        }).id(recipe.id)
    })
})