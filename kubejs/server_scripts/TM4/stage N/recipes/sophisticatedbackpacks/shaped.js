ServerEvents.recipes((event) => {
    const prefix = 'gribtweaks:sophisticatedbackpacks/shaped/';
    const recipes = [  
          {
            output: 'sophisticatedbackpacks:backpack',
            pattern: ['CAC', 'CDC', 'A A'],
            key: {
              A: '#forge:leather',
              C: '#forge:string',
              D: '#forge:chests/wooden'
            },
            id: `${prefix}backpack`
          },
          // {
          //   output: 'sophisticatedstorage:iron_chest',
          //   pattern: ['CBC', 'BAB', 'CBC'],
          //   key: {
          //     A: 'sophisticatedstorage:copper_chest',
          //     B: 'minecraft:iron_block',
          //     C: '#forge:plates/iron'
          //   },
          //   id: `${prefix}iron_chest`
          // },
    ];
    
    recipes.forEach((recipe) => {
        event.shaped(recipe.output, recipe.pattern, recipe.key).id(recipe.id);
    });
  });