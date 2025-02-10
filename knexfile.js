const { NODE_ENV = 'development', DATABASE_URL } = process.env;
require('dotenv').config({ path: `${__dirname}/${NODE_ENV}.env` });

const isProduction = NODE_ENV === 'production';
const isLocal =
  DATABASE_URL.includes('localhost') || DATABASE_URL.includes('127.0.0.1');

const dbConfig = {
  client: 'pg',
  connection: isProduction
    ? {
        connectionString: DATABASE_URL,
        ssl: isLocal ? false : { rejectUnauthorized: false },
      }
    : {
        connectionString: DATABASE_URL,
        ssl: false,
      },
  migrations: { directory: './db/migrations' },
  seeds: { directory: './db/seeds' },
};

module.exports = dbConfig;
