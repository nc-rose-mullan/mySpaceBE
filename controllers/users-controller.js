const { getUsers } = require('../models/users-model');

exports.fetchUsers = (req, res, next) => {
  getUsers().then((users) => {
    res.send({ users });
  });
};
