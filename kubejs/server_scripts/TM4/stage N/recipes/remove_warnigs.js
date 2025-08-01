ServerEvents.recipes(event => {
    const id = [
        'megacells:cells/standard/chemical_storage_cell_64m',
        'megacells:cells/standard/chemical_storage_cell_1m',
        'megacells:cells/standard/chemical_storage_cell_64m_with_housing',
        'megacells:cells/standard/chemical_storage_cell_4m',
        'megacells:cells/standard/chemical_storage_cell_256m',
        'megacells:cells/standard/chemical_storage_cell_16m',
        'megacells:cells/portable/portable_chemical_cell_256m',
        'megacells:cells/mega_chemical_cell_housing',
        'megacells:cells/standard/chemical_storage_cell_1m_with_housing',
        'megacells:cells/standard/chemical_storage_cell_4m_with_housing',
        'megacells:cells/portable/portable_chemical_cell_4m',
        'megacells:cells/portable/portable_chemical_cell_1m',
        'megacells:cells/standard/chemical_storage_cell_256m_with_housing',
        'megacells:cells/standard/radioactive_chemical_cell',
        'megacells:cells/portable/portable_chemical_cell_16m',
        'megacells:cells/standard/chemical_storage_cell_16m_with_housing',
        'megacells:cells/portable/portable_chemical_cell_64m',
        'create_central_kitchen:sequenced_assembly/veggie_wrap',
        'ftbic:shapeless/sulfur_from_hammer',
        'creategoggles:module_goggle_unit',
        'create_confectionery:chocolate_recipe_6',
        'create_confectionery:white_chocolate_recipe_6',
        'create_crystal_clear:steel_tinted_glass_casing',
        'create_confectionery:black_chocolate_recipe_6',
        'create_confectionery:ruby_chocolate_recipe_6',
        'alexsdelight:barbecue_on_a_stick'
    
    ]

    id.forEach(recipe => {
        event.remove({id: recipe})
    })
})