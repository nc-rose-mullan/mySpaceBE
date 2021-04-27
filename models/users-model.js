const connection = require('../db/connection');

exports.getUsers = () => connection('users').select('*');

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
