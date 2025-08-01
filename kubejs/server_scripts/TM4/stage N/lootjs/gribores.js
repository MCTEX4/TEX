LootJS.modifiers((event) => {
  const blocks = [
    { block: 'gribtweaks:osmium_ore', drop: 'gribtweaks:raw_osmium' },
    { block: 'gribtweaks:deepslate_osmium_ore', drop: 'gribtweaks:raw_osmium' },

    { block: 'gribtweaks:witch_ore', drop: 'gribtweaks:raw_witch_ingot' },

    { block: 'gribtweaks:arcane_crystal_ore', drop: 'gribtweaks:arcane_crystal' },
    { block: 'gribtweaks:deepslate_arcane_crystal_ore', drop: 'gribtweaks:arcane_crystal' },

    { block: 'gribtweaks:runic_stone', drop: 'gribtweaks:rune' },
    { block: 'gribtweaks:runic_deepslate', drop: 'gribtweaks:rune' },

    { 
      block: 'gribtweaks:ametrine_ore', drop: 'gribtweaks:ametrine_geode', 
      alternative: { item: 'gribtweaks:ametrine_ore_crystal', chance: 0.03 } 
    }
  ];

  blocks.forEach((ore) => {
    const lootModifier = event.addBlockLootModifier(ore.block)
      .removeLoot(ore.block)
      .addLoot(ore.drop)
      .applyOreBonus('minecraft:fortune');

    if (ore.alternative) {
      lootModifier.addAlternativesLoot(
        LootEntry.of(ore.alternative.item).when((c) => c.randomChance(ore.alternative.chance))
      );
    }

    lootModifier
      .randomChanceWithEnchantment('minecraft:silk_touch', [0, 1])
      .removeLoot(Ingredient.all)
      .addLoot(ore.block);
  });
});