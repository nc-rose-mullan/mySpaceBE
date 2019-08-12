const express = require("express");
const { getEndpoints } = require("../controllers/api-controller");
const { handleInvalidMethod } = require("../errors/index");

const apiRouter = express.Router();

apiRouter
  .route("/")
  .get(getEndpoints)
  .all(handleInvalidMethod);

module.exports = apiRouter;
