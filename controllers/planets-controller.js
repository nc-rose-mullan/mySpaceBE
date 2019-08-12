const { getPlanets } = require("../models/planets-model");

exports.fetchPlanets = (req, res, next) => {
  getPlanets();
};
