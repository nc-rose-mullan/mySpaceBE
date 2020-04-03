exports.up = function(knex) {
  return knex.schema.createTable("planets", planetsTable => {
    planetsTable.increments("planet_id");
    planetsTable.string("planet_name").notNullable();
    planetsTable.string("img");
    planetsTable
      .string("type")
      .references("types.slug")
      .notNullable();
    planetsTable.decimal("au_from_sun").notNullable();
    planetsTable.bigInteger("mean_diameter_miles");
    planetsTable.string("fun_fact", 1000);
    planetsTable.bigInteger("mean_temp_c");
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable("planets");
};

// hasRingSystem - boolean
