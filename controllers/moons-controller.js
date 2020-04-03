const { getMoons } = require("../models/moons-model");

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
