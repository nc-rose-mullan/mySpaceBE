const { typesData, planetsData, moonsData } = require("../data/index");
const { createRef } = require("../utils/utils");

exports.seed = connection => {
  return connection.migrate
    .rollback()
    .then(() => {
      return connection.migrate.latest();
    })
    .then(() => {
      return connection("types").insert(typesData);
    })
    .then(() => {
      return connection("planets")
        .insert(planetsData)
        .returning("*");
    })
    .then(planetsRows => {
      // will continue when moon endpoints needed
      const planetsRef = createRef(planetsRows, "name", "planet_id");
    });
};
