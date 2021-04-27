const {
  getUsers,
  getSingleUser,
  incrementUsersStars,
} = require('../models/users-model');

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

exports.patchUsersStars = (req, res, next) => {
  const { inc_stars } = req.body;
  incrementUsersStars(req.params.username, inc_stars)
    .then((user) => {
      res.send({ user });
    })
    .catch(next);
};
