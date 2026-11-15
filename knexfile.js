const ENV = process.env.NODE_ENV || 'development';

require('dotenv').config({ path: `${__dirname}/.env.${ENV}` });

const { DATABASE_URL } = process.env;

if (!DATABASE_URL) {
  throw new Error(
    `❌ DATABASE_URL is missing. Add it to .env.${ENV} (see README).`
  );
}

module.exports = {
  client: 'pg',
  connection: DATABASE_URL,
  migrations: { directory: `${__dirname}/db/migrations` },
  seeds: { directory: `${__dirname}/db/seeds` },
};
