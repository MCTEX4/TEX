ServerEvents.recipes((event) => {
  const prefix = 'gribtweaks:instruments/shaped/';
  const recipes = [
        {
          output: 'minecraft:stone_sword',
          pattern: ['A','B','C'],
          key: {
            A: 'minecraft:cobblestone',
            B: '#forge:stone',
            C: 'gribtweaks:stone_stick'
          },
          id: `${prefix}stone_sword`
        },
        {
          output: 'minecraft:stone_hoe',
          pattern: [' AB',' C ',' D '],
          key: {
              A: 'minecraft:cobblestone',
              B: '#forge:stone',
              C: 'biggerreactors:graphite_ingot',
              D: 'gribtweaks:stone_stick'
          },
          id: `${prefix}stone_hoe`
        },
        {
          output: 'minecraft:stone_axe',
          pattern: [' AB',' CB',' D '],
          key: {
              A: 'minecraft:cobblestone',
              B: '#forge:stone',
              C: 'biggerreactors:graphite_ingot',
              D: 'gribtweaks:stone_stick'
          },
          id: `${prefix}stone_axe`
        },
        {
          output: 'minecraft:stone_pickaxe',
          pattern: ['BAB',' C ',' D '],
          key: {
              A: 'minecraft:cobblestone',
              B: '#forge:stone',
              C: 'biggerreactors:graphite_ingot',
              D: 'gribtweaks:stone_stick'
          },
          id: `${prefix}stone_pickaxe`
        },
        {
          output: 'minecraft:stone_shovel',
          pattern: ['A','B','C'],
          key: {
              A: 'minecraft:cobblestone',
              B: 'biggerreactors:graphite_ingot',
              C: 'gribtweaks:stone_stick'
          },
          id: `${prefix}stone_shovel`
        },

//////////////////////////////////////////////////////////////////////////////////

        {
          output: 'minecraft:iron_sword',
          pattern: ['D','D','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              D: 'minecraft:iron_ingot'
          },
          id: `${prefix}iron_sword`
        },
        {
          output: 'minecraft:iron_hoe',
          pattern: [' CD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'minecraft:iron_ingot'
          },
          id: `${prefix}iron_hoe`
        },
        {
          output: 'minecraft:iron_axe',
          pattern: [' CD',' BD',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'minecraft:iron_ingot'
          },
          id: `${prefix}iron_axe`
        },
        {
          output: 'minecraft:iron_pickaxe',
          pattern: ['DCD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'minecraft:iron_ingot'
          },
          id: `${prefix}iron_pickaxe`
        },
        {
          output: 'minecraft:iron_shovel',
          pattern: ['D','B','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              D: 'minecraft:iron_ingot'
          },
          id: `${prefix}iron_shovel`
        },

//////////////////////////////////////////////////////////////////////////////////

        {
          output: 'twilightforest:ironwood_sword',
          pattern: ['D','D','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              D: 'twilightforest:ironwood_ingot'
          },
          id: `${prefix}ironwood_sword`
        },
        {
          output: 'twilightforest:ironwood_hoe',
          pattern: [' CD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'twilightforest:ironwood_ingot'
          },
          id: `${prefix}ironwood_hoe`
        },
        {
          output: 'twilightforest:ironwood_axe',
          pattern: [' CD',' BD',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'twilightforest:ironwood_ingot'
          },
          id: `${prefix}ironwood_axe`
        },
        {
          output: 'twilightforest:ironwood_pickaxe',
          pattern: ['DCD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'twilightforest:ironwood_ingot'
          },
          id: `${prefix}ironwood_pickaxe`
        },
        {
          output: 'twilightforest:ironwood_shovel',
          pattern: ['D','B','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              D: 'twilightforest:ironwood_ingot'
          },
          id: `${prefix}ironwood_shovel`
        },

//////////////////////////////////////////////////////////////////////////////////

        {
          output: 'twilightforest:steeleaf_sword',
          pattern: ['D','D','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              D: 'twilightforest:steeleaf_ingot'
          },
          id: `${prefix}steeleaf_sword`
        },
        {
          output: 'twilightforest:steeleaf_hoe',
          pattern: [' CD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'twilightforest:steeleaf_ingot'
          },
          id: `${prefix}steeleaf_hoe`
        },
        {
          output: 'twilightforest:steeleaf_axe',
          pattern: [' CD',' BD',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'twilightforest:steeleaf_ingot'
          },
          id: `${prefix}steeleaf_axe`
        },
        {
          output: 'twilightforest:steeleaf_pickaxe',
          pattern: ['DCD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'twilightforest:steeleaf_ingot'
          },
          id: `${prefix}steeleaf_pickaxe`
        },
        {
          output: 'twilightforest:steeleaf_shovel',
          pattern: ['D','B','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              D: 'twilightforest:steeleaf_ingot'
          },
          id: `${prefix}steeleaf_shovel`
        },

//////////////////////////////////////////////////////////////////////////////////

        {
          output: 'twilightforest:knightmetal_sword',
          pattern: ['D','D','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              D: 'twilightforest:knightmetal_ingot'
          },
          id: `${prefix}knightmetal_sword`
        },
        {
          output: 'twilightforest:knightmetal_axe',
          pattern: [' CD',' BD',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'twilightforest:knightmetal_ingot'
          },
          id: `${prefix}knightmetal_axe`
        },
        {
          output: 'twilightforest:knightmetal_pickaxe',
          pattern: ['DCD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'twilightforest:knightmetal_ingot'
          },
          id: `${prefix}knightmetal_pickaxe`
        },

//////////////////////////////////////////////////////////////////////////////////

        {
          output: 'minecraft:diamond_sword',
          pattern: ['D','D','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              D: 'minecraft:diamond'
          },
          id: `${prefix}diamond_sword`
        },
        {
          output: 'minecraft:diamond_hoe',
          pattern: [' CD',' A ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              C: 'minecraft:flint',
              D: 'minecraft:diamond'
          },
          id: `${prefix}diamond_hoe`
        },
        {
          output: 'minecraft:diamond_axe',
          pattern: [' CD',' AD',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              C: 'minecraft:flint',
              D: 'minecraft:diamond'
          },
          id: `${prefix}diamond_axe`
        },
        {
          output: 'minecraft:diamond_pickaxe',
          pattern: ['DCD',' A ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              C: 'minecraft:flint',
              D: 'minecraft:diamond'
          },
          id: `${prefix}diamond_pickaxe`
        },
        {
          output: 'minecraft:diamond_shovel',
          pattern: ['D','A','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              D: 'minecraft:diamond'
          },
          id: `${prefix}diamond_shovel`
        },

//////////////////////////////////////////////////////////////////////////////////

        {
          output: 'ae2:certus_quartz_sword',
          pattern: ['D','D','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              D: '#forge:gems/certus_quartz'
          },
          id: `${prefix}certus_quartz_sword`
        },
        {
          output: 'ae2:certus_quartz_hoe',
          pattern: [' CD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: '#forge:gems/certus_quartz'
          },
          id: `${prefix}certus_quartz_hoe`
        },
        {
          output: 'ae2:certus_quartz_axe',
          pattern: [' CD',' BD',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: '#forge:gems/certus_quartz'
          },
          id: `${prefix}certus_quartz_axe`
        },
        {
          output: 'ae2:certus_quartz_pickaxe',
          pattern: ['DCD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: '#forge:gems/certus_quartz'
          },
          id: `${prefix}certus_quartz_pickaxe`
        },
        {
          output: 'ae2:certus_quartz_shovel',
          pattern: ['D','B','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              D: '#forge:gems/certus_quartz'
          },
          id: `${prefix}certus_quartz_shovel`
        },

//////////////////////////////////////////////////////////////////////////////////

        {
          output: 'ae2:nether_quartz_sword',
          pattern: ['D','D','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              D: 'minecraft:quartz'
          },
          id: `${prefix}nether_quartz_sword`
        },
        {
          output: 'ae2:nether_quartz_hoe',
          pattern: [' CD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'minecraft:quartz'
          },
          id: `${prefix}nether_quartz_hoe`
        },
        {
          output: 'ae2:nether_quartz_axe',
          pattern: [' CD',' BD',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'minecraft:quartz'
          },
          id: `${prefix}nether_quartz_axe`
        },
        {
          output: 'ae2:nether_quartz_pickaxe',
          pattern: ['DCD',' B ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              C: 'minecraft:flint',
              D: 'minecraft:quartz'
          },
          id: `${prefix}nether_quartz_pickaxe`
        },
        {
          output: 'ae2:nether_quartz_shovel',
          pattern: ['D','B','A'],
          key: {
              A: 'gribtweaks:iron_stick',
              B: '#forge:rods/wooden',
              D: 'minecraft:quartz'
          },
          id: `${prefix}nether_quartz_shovel`
        },

//////////////////////////////////////////////////////////////////////////////////

        {
          output: 'occultism:iesnium_pickaxe',
          pattern: ['DCD',' A ',' A '],
          key: {
              A: 'gribtweaks:iron_stick',
              C: 'minecraft:flint',
              D: 'occultism:iesnium_ingot'
          },
          id: `${prefix}iesnium_pickaxe`
        },

//////////////////////////////////////////////////////////////////////////////////
  ];
  
  recipes.forEach((recipe) => {
      event.shaped(recipe.output, recipe.pattern, recipe.key).id(recipe.id);
  });
});