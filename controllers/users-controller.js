const { getUsers, getSingleUser } = require('../models/users-model');

exports.fetchUsers = (req, res, next) => {
  getUsers()
    .then((users) => {
      res.send({ users });
    })
    .catch(next);
};

exports.fetchSingleUser = (req, res, next) => {
  getSingleUser(req.params.username)
    .then((user) => {
      res.send({ user });
    })
    .catch(next);
};
