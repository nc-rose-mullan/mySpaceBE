const express = require('express');
const { handleInvalidMethod } = require('../errors/index');
const { fetchUsers } = require('../controllers/users-controller');

const usersRouter = express.Router();

usersRouter.route('/').get(fetchUsers).all(handleInvalidMethod);

module.exports = usersRouter;
