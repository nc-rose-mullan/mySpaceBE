exports.up = function(knex) {
  return knex.schema.createTable("planets", planetsTable => {
    planetsTable.increments("planet_id");
    planetsTable.string("name").notNullable();
    planetsTable.string("img");
    planetsTable.string("type").references("types.slug");
    planetsTable.string("miles_from_sun");
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable("planets");
};
