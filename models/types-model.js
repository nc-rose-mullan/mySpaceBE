const connection = require("../db/connection");

exports.checkTypeExistence = slug => {
  console.log(slug);
  return connection("types")
    .first("types.slug")
    .where({ slug });
};
