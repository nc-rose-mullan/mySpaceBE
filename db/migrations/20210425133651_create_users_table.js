exports.up = function (knex) {
  return knex.schema.createTable('users', (usersTable) => {
    usersTable.text('username').primary();
    usersTable.text('avatar_url');
    usersTable.integer('stars').defaultTo(0);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable('users');
};
