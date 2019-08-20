const express = require("express");
const cors = require("cors");
const apiRouter = require("./routes/api-router");
const {
  handle500,
  handleCustomErrors,
  handlePsqlErrors
} = require("./errors/index");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", apiRouter);
app.all("/*", (req, res, next) => {
  next({ status: 404, msg: "Path not found" });
});

app.use(handleCustomErrors);
app.use(handlePsqlErrors);
app.use(handle500);

module.exports = app;
