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
    .catch(next);
};

exports.postPlanet = (req, res, next) => {
  const {
    body: { planet_name, type, au_from_sun, img }
  } = req;
  insertPlanet(planet_name, type, au_from_sun, img)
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
