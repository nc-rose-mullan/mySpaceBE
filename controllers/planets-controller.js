const { getPlanets, insertPlanet } = require("../models/planets-model");

exports.fetchPlanets = (req, res, next) => {
  getPlanets()
    .then(planets => {
      res.status(200).send({ planets });
    })
    .catch(console.log);
};

exports.postPlanet = (req, res, next) => {
  const { body: newPlanet } = req;
  insertPlanet(newPlanet)
    .then(planet => {
      res.status(201).send({ planet });
    })
    .catch(console.log);
};
