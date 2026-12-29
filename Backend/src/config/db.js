const service = require("../service.mjs");

const { db } = service.default.load();
const { jwtSecret } = service.default.input();

module.exports = { db, jwtSecret: jwtSecret.expose() };
