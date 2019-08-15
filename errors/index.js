exports.handleInvalidMethod = (req, res, next) => {
  res.status(405).send({ msg: "Method not allowed" });
};

exports.handleCustomErrors = (err, req, res, next) => {
  const refObj = {
    404: "Not found",
    400: "Bad request"
  };
  const { status, msg } = err;
  if (status) {
    return res.status(status).send({ msg: `${refObj[status]}: ${msg}` });
  } else {
    next(err);
  }
};

exports.handle500 = (err, req, res, next) => {
  console.log("in handle500");
  res.status(500).send({ msg: "Internal Server Error" });
};
