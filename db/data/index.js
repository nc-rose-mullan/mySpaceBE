const devData = require("./dev-data");
const testData = require("./test-data");

const ENV = process.env.NODE_ENV || "dev";

const dataRef = {
  test: testData,
  dev: devData,
  production: devData
};

module.exports = dataRef[ENV];
