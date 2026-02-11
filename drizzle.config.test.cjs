const { defineConfig } = require("drizzle-kit");

module.exports = defineConfig({
  out: "./migrations",
  schema: "./dummy.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://postgres:1213@localhost:5432/vevoline",
  },
});
