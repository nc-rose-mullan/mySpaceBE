require('dotenv').config({
  path: `${__dirname}/../.env.${process.env.NODE_ENV}`,
});
const knex = require('knex');

const ENV = process.env.NODE_ENV || 'development';

if (!process.env.DATABASE_URL && ENV === 'production') {
  throw new Error(
    '❌ DATABASE_URL is missing. Check your Render environment variables.'
  );
}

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
