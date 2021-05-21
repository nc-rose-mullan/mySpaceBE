const connection = require('../db/connection');

exports.getUsers = () =>
  connection('users').select('*').orderBy('username', 'asc');

exports.getSingleUser = (username) =>
  connection('users')
    .select('*')
    .where({ username })
    .first()
    .then((user) => {
      if (!user)
        return Promise.reject({
          status: 404,
          msg: 'Username is not in the database',
        });
      return user;
    });

exports.incrementUsersStars = (username, increment) =>
  increment || increment === 0
    ? connection('users')
        .where({ username })
        .increment('stars', increment)
        .returning('*')
        .then(([user]) => {
          if (!user)
            return Promise.reject({
              status: 404,
              msg: 'Username is not in the database',
            });
          return user;
        })
    : Promise.reject({
        status: 400,
        msg: 'inc_stars not provided',
      });
