module.exports = {
  development: {
    username: process.env.BD_USER,
    password: process.env.BD_PASSWORD,
    database: process.env.BD_DATABASE,
    host: process.env.BD_HOST || "127.0.0.1",
    dialect: process.env.BD_DIALECT,
    port: process.env.BD_PORT,
  },
  test: {
    username: process.env.BD_USER,
    password: process.env.BD_PASSWORD,
    database: process.env.BD_DATABASE,
    host: process.env.BD_HOST || "127.0.0.1",
    dialect: process.env.BD_DIALECT,
    port: process.env.BD_PORT,
  },
  production: {
    username: process.env.BD_USER,
    password: process.env.BD_PASSWORD,
    database: process.env.BD_DATABASE,
    host: process.env.BD_HOST || "127.0.0.1",
    dialect: process.env.BD_DIALECT,
    port: process.env.BD_PORT,
  },
};
