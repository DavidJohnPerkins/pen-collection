require("dotenv").config();

const config = {
  server: {
    port: process.env.PORT || 8085,
  },
  db: {
    url: process.env.MIDDLEWARE_URL || 'localhost',
  },
};
console.log(config);

if (!config.db.url) {
  throw new Error("MIDDLEWARE_URL is required but missing");
}

module.exports = config;
