const { getEndpoints, runSeed } = require('../models/api-model');

exports.fetchEndpoints = (req, res, next) => {
  const endpoints = getEndpoints();
  res.status(200).send(endpoints);
};

exports.seedDb = (req, res, next) => {
  runSeed().then(() => {
    res.status(200).send({ msg: 'db seeded ok' });
  });
};
