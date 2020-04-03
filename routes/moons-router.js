const express = require("express");
// const { handleInvalidMethod } = require("../errors/index");
const {
  fetchMoons
  //   postPlanet,
  //   fetchSinglePlanet
} = require("../controllers/moons-controller");

const moonsRouter = express.Router();

moonsRouter.route("/").get(fetchMoons);
//   .post(postPlanet)
//   .all(handleInvalidMethod);

// moonsRouter
//   .route("/:planet_id")
//   .get(fetchSinglePlanet)
//   .all(handleInvalidMethod);

module.exports = moonsRouter;
