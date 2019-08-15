const express = require("express");
const { handleInvalidMethod } = require("../errors/index");
const {
  fetchPlanets,
  postPlanet
} = require("../controllers/planets-controller");

const planetsRouter = express.Router();

planetsRouter
  .route("/")
  .get(fetchPlanets)
  .post(postPlanet)
  .all(handleInvalidMethod);

module.exports = planetsRouter;
