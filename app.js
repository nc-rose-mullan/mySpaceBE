const express = require("express");
const cors = require("cors");
const apiRouter = require("./routes/api-router");
const {
  handle500,
  handleCustomErrors,
  handlePsqlErrors,
  handleInvalidMethod
} = require("./errors/index");

const app = express();

app.use(cors());
app.use(express.json());

app
  .route("/")
  .get((req, res, next) => {
    res.status(200).send({
      msg:
        "Welcome to our planets api! Go to /api for a list of the endpoints available"
    });
  })
  .all(handleInvalidMethod);

app
  .route("/broken")
  .get((req, res, next) => {
    next(new Error("Deliberately broken endpoint"));
  })
  .all(handleInvalidMethod);

app.use("/api", apiRouter);

app.all("/*", (req, res, next) => {
  next({ status: 404, msg: "Path not found" });
});

app.use(handleCustomErrors);
app.use(handlePsqlErrors);
app.use(handle500);

module.exports = app;
