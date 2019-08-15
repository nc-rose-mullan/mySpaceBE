exports.up = function(knex) {
  return knex.schema.createTable("planets", planetsTable => {
    planetsTable.increments("planet_id");
    planetsTable.string("name").notNullable();
    planetsTable.string("img");
    planetsTable
      .string("type")
      .references("types.slug")
      .notNullable();
    planetsTable.decimal("au_from_sun").notNullable();
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable("planets");
};
