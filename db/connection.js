const ENV = process.env.NODE_ENV || 'development';
const knex = require('knex');

const config =
  ENV === 'production'
    ? {
        client: 'pg',
        connection: {
          connectionString: process.env.DATABASE_URL,
          ssl: { rejectUnauthorized: false },
        },
        seeds: {
          directory: `${__dirname}/seeds`,
        },
        migrations: {
          directory: `${__dirname}/migrations`,
        },
      }
    : require('../knexfile.js');

const connection = knex(config);

module.exports = connection;
