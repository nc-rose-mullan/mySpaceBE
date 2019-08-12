const express = require("express");
const { handleInvalidMethod } = require("../errors/index");
const { fetchPlanets } = require("../controllers/planets-controller");

const planetsRouter = express.Router();

planetsRouter
  .route("/")
  .get(fetchPlanets)
  .all(handleInvalidMethod);

module.exports = planetsRouter;
