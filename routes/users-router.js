const express = require('express');
const { handleInvalidMethod } = require('../errors/index');
const {
  fetchUsers,
  fetchSingleUser,
  patchUsersStars,
} = require('../controllers/users-controller');

const usersRouter = express.Router();

usersRouter.route('/').get(fetchUsers).all(handleInvalidMethod);

usersRouter
  .route('/:username')
  .get(fetchSingleUser)
  .patch(patchUsersStars)
  .all(handleInvalidMethod);

module.exports = usersRouter;
