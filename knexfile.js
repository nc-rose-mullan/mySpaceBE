const { NODE_ENV = 'dev' } = process.env;
require('dotenv').config({ path: `${__dirname}/${NODE_ENV}.env` });

const { DATABASE_URL } = process.env;

const dbConfig = {
  client: 'pg',
  connection: {
    database: NODE_ENV === 'test' ? 'space_facts_test' : 'space_facts',
  },
  migrations: {
    directory: './db/migrations',
  },
  seeds: {
    directory: './db/seeds',
  },
};

if (NODE_ENV === 'production') {
  dbConfig.connection = {
    connectionString: DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  };
}

module.exports = dbConfig;
