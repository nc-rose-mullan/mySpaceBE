const express = require("express");
const planetsRouter = require("../routes/planets-router.js");
const { fetchEndpoints } = require("../controllers/api-controller");
const { handleInvalidMethod } = require("../errors/index");

const apiRouter = express.Router();

apiRouter
  .route("/")
  .get(fetchEndpoints)
  .all(handleInvalidMethod);

apiRouter.use("/planets", planetsRouter);

module.exports = apiRouter;
