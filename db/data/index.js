const devData = require("./dev-data");
const testData = require("./test-data");

const ENV = process.env.NODE_ENV || "development";

const dataRef = {
  test: testData,
  dev: devData,
  development: devData
};

module.exports = dataRef[ENV];
