module.exports = {
  HOST: process.env.DB_HOST || "ep-cold-cake-adn3ocmz-pooler.c-2.us-east-1.aws.neon.tech",
  USER: process.env.DB_USER || "neondb_owner",
  PASSWORD: process.env.DB_PASSWORD || "npg_9vwtSz0PujhA",
  DB: process.env.DB_NAME || "neondb",
  dialect: "postgres",

  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};