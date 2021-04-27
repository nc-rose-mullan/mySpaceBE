const {
  typesData,
  planetsData,
  moonsData,
  usersData,
} = require('../data/index');
const { createRef, formatData } = require('../utils/utils');

exports.seed = (connection) => {
  return connection.migrate
    .rollback()
    .then(() => {
      return connection.migrate.latest();
    })
    .then(() => {
      return connection('types').insert(typesData);
    })
    .then(() => {
      return connection('planets').insert(planetsData).returning('*');
    })
    .then((planetsRows) => {
      const planetsRef = createRef(planetsRows, 'planet_name', 'planet_id');
      const formattedMoons = formatData(
        moonsData,
        planetsRef,
        'orbits',
        'planet_id'
      );
      return connection('moons').insert(formattedMoons);
    })
    .then(() => {
      return connection('users').insert(usersData);
    });
};
