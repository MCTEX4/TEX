ServerEvents.recipes(event =>{
    // OSMIUM ORE ------------------------------------------------------------------
    event.smelting('gribtweaks:ingot_osmium', 'gribtweaks:osmium_ore').xp(1.0) 
    event.blasting('gribtweaks:ingot_osmium', 'gribtweaks:osmium_ore').xp(1.0)  
    event.smelting('gribtweaks:ingot_osmium', 'gribtweaks:raw_osmium').xp(0.5)  
    event.blasting('gribtweaks:ingot_osmium', 'gribtweaks:raw_osmium').xp(0.5)  
    event.smelting('gribtweaks:ingot_osmium', 'gribtweaks:deepslate_osmium_ore').xp(1.0) 
    event.blasting('gribtweaks:ingot_osmium', 'gribtweaks:deepslate_osmium_ore').xp(1.0)  

    // WITCH ORE ------------------------------------------------------------------
    event.smelting('gribtweaks:witch_ingot', 'gribtweaks:witch_ore').xp(1.0) 
    event.blasting('gribtweaks:witch_ingot', 'gribtweaks:witch_ore').xp(1.0)  
    event.smelting('gribtweaks:witch_ingot', 'gribtweaks:raw_witch_ingot').xp(0.5)  
    event.blasting('gribtweaks:witch_ingot', 'gribtweaks:raw_witch_ingot').xp(0.5)  

    // AMETRINE ORE ------------------------------------------------------------------
    event.smelting('gribtweaks:ametrine_ingot', 'gribtweaks:ametrine_geode').xp(0.5)       
    event.blasting('gribtweaks:ametrine_ingot', 'gribtweaks:ametrine_geode').xp(0.5)  
    event.smelting('gribtweaks:ametrine_ingot', 'gribtweaks:ametrine_ore').xp(1.0)       
    event.blasting('gribtweaks:ametrine_ingot', 'gribtweaks:ametrine_ore').xp(1.0)  

    // ARCANE CRYSTAL ORE ------------------------------------------------------------------
    event.smelting('gribtweaks:arcane_crystal','gribtweaks:deepslate_arcane_crystal_ore').xp(0.5) 
    event.blasting('gribtweaks:arcane_crystal','gribtweaks:deepslate_arcane_crystal_ore').xp(0.5) 
    event.smelting('gribtweaks:arcane_crystal','gribtweaks:arcane_crystal_ore').xp(0.5) 
    event.blasting('gribtweaks:arcane_crystal','gribtweaks:arcane_crystal_ore').xp(0.5) 
    event.smelting('gribtweaks:arcane_crystal_dust','gribtweaks:arcane_crystal').xp(1.0) 
    event.blasting('gribtweaks:arcane_crystal_dust','gribtweaks:arcane_crystal').xp(1.0) 

    // RUNIC ORE ------------------------------------------------------------------
    event.smelting('gribtweaks:rune','gribtweaks:runic_stone').xp(0.5) 
    event.blasting('gribtweaks:rune','gribtweaks:runic_stone').xp(0.5) 
    event.smelting('gribtweaks:rune','gribtweaks:runic_deepslate').xp(0.5) 
    event.blasting('gribtweaks:rune','gribtweaks:runic_deepslate').xp(0.5) 

    // OTHER ------------------------------------------------------------------
    event.smelting('gribtweaks:obsidian_ingot','gribtweaks:obsidian_with_iron').xp(0.1) 
    event.blasting('gribtweaks:obsidian_ingot','gribtweaks:obsidian_with_iron').xp(0.1) 
})