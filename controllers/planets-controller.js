const {
  getPlanets,
  insertPlanet,
  getSinglePlanet
} = require("../models/planets-model");

exports.fetchPlanets = (req, res, next) => {
  const {
    query: { sort_by, order_by, type }
  } = req;
  getPlanets(sort_by, order_by, type)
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
    .catch(next);
};

exports.fetchSinglePlanet = (req, res, next) => {
  const {
    params: { planet_id }
  } = req;
  getSinglePlanet(planet_id)
    .then(planet => {
      res.status(200).send({ planet });
    })
    .catch(next);
};
