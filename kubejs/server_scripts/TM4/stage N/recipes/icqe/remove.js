ServerEvents.recipes(event => {
    const output = [
		    'icqe:molecular_transformer',
    ]


    output.forEach(recipe => {
        event.remove({output: recipe})
    })
})