const connection = require("../db/connection");

exports.checkTypeExistence = slug => {
  return connection("types")
    .first("types.slug")
    .where({ slug });
};
