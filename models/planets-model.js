const connection = require("../db/connection");
const { checkTypeExistence } = require("./types-model");

exports.getPlanets = (sort_by = "au_from_sun", order_by = "asc", type) => {
  if (!["asc", "desc"].includes(order_by))
    return Promise.reject({
      status: 404,
      msg: "Value in query does not exist in database"
    });
  return connection("planets")
    .select("planets.planet_name", "planets.planet_id", "au_from_sun", "type")
    .leftJoin("moons", "planets.planet_id", "moons.planet_id")
    .count("moon_id as moon_count")
    .groupBy("planets.planet_id")
    .orderBy(sort_by, order_by)
    .modify(query => {
      if (type) query.where({ type });
    })
    .then(planets => {
      if (planets.length === 0) {
        return Promise.all([planets, checkTypeExistence(type)]);
      } else {
        const typeExists = true;
        return [planets, typeExists];
      }
    })
    .then(([planets, typeExists]) => {
      if (typeExists) return planets;
      else
        return Promise.reject({
          status: 404,
          msg: "Type does not exist in database"
        });
    });
};

exports.insertPlanet = (planet_name, type, au_from_sun, img) => {
  const newPlanet = { planet_name, type, au_from_sun, img };
  return connection("planets")
    .insert(newPlanet)
    .returning("*")
    .then(([addedPlanet]) => {
      return addedPlanet;
    });
};

exports.getSinglePlanet = planet_id => {
  if (isNaN(+planet_id))
    return Promise.reject({
      status: 400,
      msg: "Incorrect data type for id"
    });
  else
    return connection("planets")
      .first(
        "planets.planet_name",
        "planets.planet_id",
        "au_from_sun",
        "type",
        "img",
        "mean_diameter_miles",
        "fun_fact",
        "mean_temp_c"
      )
      .where("planets.planet_id", planet_id)
      .leftJoin("moons", "planets.planet_id", "moons.planet_id")
      .count("moon_id as moon_count")
      .groupBy("planets.planet_id")
      .then(planet => {
        if (!planet) {
          return Promise.reject({
            status: 404,
            msg: "Planet not found under that id"
          });
        } else return planet;
      });
};
