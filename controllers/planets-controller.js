const { getPlanets } = require("../models/planets-model");

exports.fetchPlanets = (req, res, next) => {
  getPlanets()
    .then(planets => {
      res.status(200).send({ planets });
    })
    .catch(console.log);
};
