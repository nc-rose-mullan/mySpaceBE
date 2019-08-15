const connection = require("../db/connection");

exports.getPlanets = () => {
  return connection("planets")
    .select("planets.name", "planets.planet_id", "au_from_sun", "type")
    .leftJoin("moons", "planets.planet_id", "moons.planet_id")
    .count("moon_id as moon_count")
    .groupBy("planets.planet_id")
    .orderBy("au_from_sun", "asc")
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
