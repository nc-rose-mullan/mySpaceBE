exports.handleInvalidMethod = (req, res, next) => {
  res.status(405).send({ msg: "Method not allowed" });
};

exports.handleCustomErrors = (err, req, res, next) => {
  console.log(err.status);
  if (err.status) {
    console.log(err.status);
    return res.status(err.status).send({ msg: err.msg });
  } else {
    console.log("hello");
    next(err);
  }
};

exports.handle500 = (err, req, res, next) => {
  console.log("in handle500");
  res.status(500).send({ msg: "Internal Server Error" });
};
