const { typesData, planetsData, moonsData } = require("../data/index");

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
      console.log(planetsRows);
    });
};
