exports.up = function(knex) {
  return knex.schema.createTable("types", typeTable => {
    typeTable
      .string("slug")
      .unique()
      .primary();
    typeTable.string("description");
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable("types");
};
