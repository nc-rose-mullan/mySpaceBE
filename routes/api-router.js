const express = require('express');
const planetsRouter = require('../routes/planets-router.js');
const moonsRouter = require('../routes/moons-router.js');
const usersRouter = require('./users-router.js');
const { fetchEndpoints, seedDb } = require('../controllers/api-controller');
const { handleInvalidMethod } = require('../errors/index');

const apiRouter = express.Router();

apiRouter.route('/').get(fetchEndpoints).all(handleInvalidMethod);
apiRouter.route('/reset').post(seedDb).all(handleInvalidMethod);

apiRouter.use('/planets', planetsRouter);
apiRouter.use('/moons', moonsRouter);
apiRouter.use('/users', usersRouter);

module.exports = apiRouter;
