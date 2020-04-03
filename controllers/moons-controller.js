const {
  getMoons
  //   insertPlanet,
  //   getSinglePlanet
} = require("../models/moons-model");

exports.fetchMoons = (req, res, next) => {
  const {
    query: { sort_by, order_by }
  } = req;
  getMoons(sort_by, order_by)
    .then(moons => {
      res.status(200).send({ moons });
    })
    .catch(next);
};

// exports.postPlanet = (req, res, next) => {
//   const {
//     body: { name, type, au_from_sun, img }
//   } = req;
//   insertPlanet(name, type, au_from_sun, img)
//     .then(planet => {
//       res.status(201).send({ planet });
//     })
//     .catch(next);
// };

// exports.fetchSinglePlanet = (req, res, next) => {
//   const {
//     params: { planet_id }
//   } = req;
//   getSinglePlanet(planet_id)
//     .then(planet => {
//       res.status(200).send({ planet });
//     })
//     .catch(next);
// };
