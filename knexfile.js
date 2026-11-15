const ENV = process.env.NODE_ENV || 'development';

require('dotenv').config({ path: `${__dirname}/.env.${ENV}` });

const { DATABASE_URL } = process.env;

if (!DATABASE_URL) {
  throw new Error(
    `❌ DATABASE_URL is missing. Add it to .env.${ENV} (see README).`
  );
}

const isLocal = /localhost|127\.0\.0\.1/.test(DATABASE_URL);

module.exports = {
  client: 'pg',
  connection: {
    connectionString: DATABASE_URL,
    // hosted databases (e.g. Neon) require SSL; local Postgres doesn't
    ssl: isLocal ? false : { rejectUnauthorized: false },
  },
  migrations: { directory: `${__dirname}/db/migrations` },
  seeds: { directory: `${__dirname}/db/seeds` },
};
