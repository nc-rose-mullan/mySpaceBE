exports.up = function(knex) {
  return knex.schema.createTable("moons", moonsTable => {
    moonsTable.increments("moon_id");
    moonsTable.string("moon_name").notNullable();
    moonsTable.integer("planet_id").references("planets.planet_id");
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable("moons");
};
