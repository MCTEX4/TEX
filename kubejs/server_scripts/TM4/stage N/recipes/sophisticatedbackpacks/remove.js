ServerEvents.recipes((event) => {
    const output = [
        // 'sophisticatedstorage:iron_chest',
        
        'sophisticatedbackpacks:backpack'
    ]


    output.forEach(recipe => {
        event.remove({output: recipe})
    })
});