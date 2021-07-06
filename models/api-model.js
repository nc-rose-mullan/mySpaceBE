const connection = require('../db/connection');
const endpoints = require('../endpoints.json');

exports.getEndpoints = () => {
  return endpoints;
};

exports.runSeed = () => {
  return connection.seed.run();
};
