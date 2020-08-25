const express = require("express");
const { handleInvalidMethod } = require("../errors/index");
const { fetchMoons } = require("../controllers/moons-controller");

const moonsRouter = express.Router();

moonsRouter
  .route("/")
  .get(fetchMoons)
  .all(handleInvalidMethod);

module.exports = moonsRouter;
