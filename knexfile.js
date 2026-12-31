
require('dotenv').config();

const connection =
  process.env.DATABASE_URL || {
    host: '127.0.0.1',
    port: 5432,
    user: 'postgres',
    password: process.env.DB_PASSWORD,
    database: 'thread_and_sole'
  };

module.exports = {
  development: {
    client: 'pg',
    connection,
    migrations: {
      directory: './migrations'
    }
  },

  production: {
    client: 'pg',
    connection: {
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      }
    },
    pool: {
      min: 0,
      max: 10
    },
    migrations: {
      directory: './migrations'
    }
  }
};
