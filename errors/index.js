const refObj = {
  404: "Not found",
  400: "Bad request",
  422: "Unprocessable Entity"
};

exports.handleInvalidMethod = (req, res, next) => {
  res.status(405).send({ msg: "Method not allowed" });
};

exports.handleCustomErrors = (err, req, res, next) => {
  const { status, msg } = err;
  if (status) {
    return res.status(status).send({ msg: `${refObj[status]}: ${msg}` });
  } else {
    next(err);
  }
};

exports.handlePsqlErrors = (err, req, res, next) => {
  const psqlErrors = {
    "23502": { status: 400, msg: "Missing keys in post request" },
    "22P02": { status: 400, msg: "Invalid datatype in post request" },
    "23503": { status: 404, msg: "Type does not exist in database" },
    "42703": { status: 404, msg: "Value in query does not exist in database" },
    "22003": { status: 422, msg: "Number input too large" }
  };
  if (psqlErrors[err.code]) {
    const { status, msg } = psqlErrors[err.code];
    return res.status(status).send({ msg: `${refObj[status]}: ${msg}` });
  } else next(err);
};

exports.handle500 = (err, req, res, next) => {
  console.log("in handle500", err);
  res.status(500).send({ msg: "Internal Server Error" });
};
