const connection = require("../db/connection");

exports.getPlanets = (sort_by = "au_from_sun", order_by = "asc", type) => {
  return connection("planets")
    .select("planets.name", "planets.planet_id", "au_from_sun", "type")
    .leftJoin("moons", "planets.planet_id", "moons.planet_id")
    .count("moon_id as moon_count")
    .groupBy("planets.planet_id")
    .orderBy(sort_by, order_by)
    .modify(query => {
      if (type) query.where({ type });
    })
    .then(planets => {
      return planets.map(planet => {
        const planetCopy = { ...planet };
        planetCopy.moon_count = +planetCopy.moon_count;
        return planetCopy;
      });
    });
};

exports.insertPlanet = newPlanet => {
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
      .first("planets.name", "planets.planet_id", "au_from_sun", "type", "img")
      .where("planets.planet_id", planet_id)
      .then(planet => {
        if (!planet) {
          return Promise.reject({
            status: 404,
            msg: "Planet not found under that id"
          });
        } else return planet;
      });
};
