WorldgenEvents.add((event) => {
  event.addOre((ore) => {
    ore.id = 'gribtweaks:osmium_ore';
    ore.biomes = {
      not: ['#minecraft:is_nether', '#minecraft:is_end', '#minecraft:is_water']
    };
    ore.addTarget('#minecraft:stone_ore_replaceables', 'gribtweaks:osmium_ore');
    ore.size(6);
    ore.count(6);
    ore.squared();
    ore.uniformHeight(0, 26);
  });

  event.addOre((ore) => {
    ore.id = 'gribtweaks:deepslate_osmium_ore';
    ore.biomes = {
      not: ['#minecraft:is_nether', '#minecraft:is_end', '#minecraft:is_water']
    };
    ore.addTarget('minecraft:deepslate', 'gribtweaks:deepslate_osmium_ore');
    ore.size(6);
    ore.count(6);
    ore.squared();
    ore.uniformHeight(-56, -8);
  });

  event.addOre((ore) => {
    ore.id = 'gribtweaks:witch_ore';
    ore.biomes = {
      not: ['#minecraft:is_nether', '#minecraft:is_end', '#minecraft:is_water']
    };
    ore.addTarget('#minecraft:stone_ore_replaceables', 'gribtweaks:witch_ore');
    ore.size(4);
    ore.count(4);
    ore.squared();
    ore.uniformHeight(0, 16);
  });
  
    event.addOre((ore) => {
      ore.id = 'gribtweaks:ametrine_ore';
      ore.biomes = {
        not: ['#minecraft:is_nether', '#minecraft:is_end', '#minecraft:is_water']
      };
      ore.addTarget('#minecraft:stone_ore_replaceables', 'gribtweaks:ametrine_ore');
      ore.size(6);
      ore.count(6);
      ore.squared();
      ore.uniformHeight(0, 30);
  });

  event.addOre((ore) => {
    ore.id = 'gribtweaks:arcane_crystal_ore';
    ore.biomes = {
      not: ['#minecraft:is_nether', '#minecraft:is_end', '#minecraft:is_water']
    };
    ore.addTarget('#minecraft:stone_ore_replaceables', 'gribtweaks:arcane_crystal_ore');
    ore.size(4);
    ore.count(4);
    ore.squared();
    ore.uniformHeight(0, 50);
  });

  event.addOre((ore) => {
    ore.id = 'gribtweaks:runic_stone';
    ore.biomes = {
      not: ['#minecraft:is_nether', '#minecraft:is_end', '#minecraft:is_water']
    };
    ore.addTarget('#minecraft:stone_ore_replaceables', 'gribtweaks:runic_stone');
    ore.size(4);
    ore.count(4);
    ore.squared();
    ore.uniformHeight(0, 50);
  });

  event.addOre((ore) => {
    ore.id = 'gribtweaks:runic_deepslate';
    ore.biomes = {
      not: ['#minecraft:is_nether', '#minecraft:is_end', '#minecraft:is_water']
    };
    ore.addTarget('minecraft:deepslate', 'gribtweaks:runic_deepslate');
    ore.size(4);
    ore.count(4);
    ore.squared();
    ore.uniformHeight(-56, -8);
  });

  event.addOre((ore) => {
    ore.id = 'gribtweaks:deepslate_arcane_crystal_ore';
    ore.biomes = {
      not: ['#minecraft:is_nether', '#minecraft:is_end', '#minecraft:is_water']
    };
    ore.addTarget('minecraft:deepslate', 'gribtweaks:deepslate_arcane_crystal_ore');
    ore.size(4);
    ore.count(4);
    ore.squared();
    ore.uniformHeight(-56, -8);
  });
});
