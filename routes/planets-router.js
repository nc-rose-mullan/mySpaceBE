const express = require("express");
const { handleInvalidMethod } = require("../errors/index");
const {
  fetchPlanets,
  postPlanet,
  fetchSinglePlanet
} = require("../controllers/planets-controller");

const planetsRouter = express.Router();

planetsRouter
  .route("/")
  .get(fetchPlanets)
  .post(postPlanet)
  .all(handleInvalidMethod);

planetsRouter
  .route("/:planet_id")
  .get(fetchSinglePlanet)
  .all(handleInvalidMethod);

module.exports = planetsRouter;
