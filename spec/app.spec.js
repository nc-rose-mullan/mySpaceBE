process.env.NODE_ENV = 'test';

const chai = require('chai');
const chaiSorted = require('chai-sorted');
const supertest = require('supertest');
const app = require('../app');
const connection = require('../db/connection');

const { expect } = chai;
chai.use(chaiSorted);
const request = supertest(app);

describe('space api', () => {
  beforeEach(() => connection.seed.run());
  after(() => connection.destroy());
  describe('/', () => {
    describe('success path', () => {
      it('GET 200: returns status ok', () => {
        return request
          .get('/')
          .expect(200)
          .then(({ body }) => {
            expect(body.msg).to.equal(
              'Welcome to our planets api! Go to /api for a list of the endpoints available'
            );
          });
      });
    });
    describe('error path', () => {
      it('GET /bad-url - 404: page not found', () => {
        return request
          .get('/bad-url')
          .expect(404)
          .then(({ body }) => {
            expect(body.msg).to.equal('Not found: Path not found');
          });
      });
      it('GET /broken - 500: internal server error', () => {
        return request
          .get('/broken')
          .expect(500)
          .then(({ body }) => {
            expect(body.msg).to.equal('Internal Server Error');
          });
      });
      it('PATCH DELETE PUT POST / - 405: method not allowed', () => {
        const invalidMethods = ['post', 'patch', 'put', 'delete'];
        return Promise.all(
          invalidMethods.map((method) => {
            return request[method]('/')
              .expect(405)
              .then(({ body }) => {
                expect(body.msg).to.equal('Method not allowed');
              });
          })
        );
      });
    });
  });
  describe('/api', () => {
    describe('success path', () => {
      it('GET 200: returns object', () => {
        return request
          .get('/api')
          .expect(200)
          .then(({ body }) => {
            expect(body.endpoints).to.be.an('object');
          });
      });
    });
    describe('error path', () => {
      it('PATCH DELETE PUT POST /api - 405: method not allowed', () => {
        const invalidMethods = ['post', 'patch', 'put', 'delete'];
        return Promise.all(
          invalidMethods.map((method) => {
            return request[method]('/api')
              .expect(405)
              .then(({ body }) => {
                expect(body.msg).to.equal('Method not allowed');
              });
          })
        );
      });
    });
  });
  describe('/api/planets', () => {
    describe('success path', () => {
      it('GET - 200, returns array of planet objects', () => {
        return request
          .get('/api/planets')
          .expect(200)
          .then(({ body: { planets } }) => {
            expect(planets).to.have.length(3);
            planets.forEach((planet) => {
              expect(planet).to.include.all.keys([
                'planet_id',
                'planet_name',
                'type',
                'au_from_sun',
              ]);
            });
          });
      });
      it('GET - 200, planet objs contain moon_count', () => {
        return request
          .get('/api/planets')
          .expect(200)
          .then(({ body: { planets } }) => {
            planets.forEach((planet) => {
              expect(planet).to.include.any.keys(['moon_count']);
              if (planet.planet_name === 'PlanetB') {
                expect(+planet.moon_count).to.equal(4);
              }
            });
          });
      });
      it('GET - 200, sort order defaults to au_from_sun asc', () => {
        return request
          .get('/api/planets')
          .expect(200)
          .then(({ body: { planets } }) => {
            expect(planets).to.be.sortedBy('au_from_sun', {
              descending: false,
            });
          });
      });
      it('GET ?sort_by - 200 when passed valid sort_by criteria', () => {
        const validSortBys = ['planet_name', 'moon_count'];
        return Promise.all(
          validSortBys.map((sort_criteria) => {
            return request
              .get(`/api/planets?sort_by=${sort_criteria}`)
              .expect(200)
              .then(({ body: { planets } }) => {
                expect(planets).to.be.sortedBy(sort_criteria, {
                  descending: false,
                });
              });
          })
        );
      });
      it('GET ?order_by - 200 and desc results when passed desc to order_by query', () => {
        return request
          .get('/api/planets?order_by=desc')
          .expect(200)
          .then(({ body: { planets } }) => {
            expect(planets).to.be.sortedBy('au_from_sun', {
              descending: true,
            });
          });
      });
      it('GET ?type - 200 and only results for that type when passed existing type', () => {
        const validTypes = ['rock', 'gas'];
        return Promise.all(
          validTypes.map((type) => {
            return request
              .get(`/api/planets?type=${type}`)
              .expect(200)
              .then(({ body: { planets } }) => {
                const isSameType = planets.every(
                  (planet) => planet.type === type
                );
                expect(isSameType).to.equal(true);
              });
          })
        );
      });
      it('GET ?non_existent_key - 200 and ignores non-existent keys', () => {
        return request
          .get('/api/planets?non_existent_key=nothing')
          .expect(200)
          .then(({ body: { planets } }) => {
            expect(planets).to.have.length(3);
          });
      });
      it('POST - 201, returns new planet with id', () => {
        const newPlanet = {
          planet_name: 'planetD',
          type: 'gas',
          au_from_sun: 0.6,
        };
        return request
          .post('/api/planets')
          .send(newPlanet)
          .expect(201)
          .then(({ body: { planet } }) => {
            expect(planet.planet_id).to.eql(4);
            expect(planet).to.include.all.keys([
              'planet_id',
              'planet_name',
              'type',
              'au_from_sun',
            ]);
          });
      });
      it('POST 201 - ignore extra keys in request', () => {
        const newPlanet = {
          planet_name: 'planetD',
          type: 'gas',
          au_from_sun: 0.6,
          non_existent_key: 'iShouldntBeHere',
        };
        return request
          .post('/api/planets')
          .send(newPlanet)
          .expect(201)
          .then(({ body: { planet } }) => {
            expect(planet.planet_id).to.eql(4);
            expect(planet).to.include.all.keys([
              'planet_id',
              'planet_name',
              'type',
              'au_from_sun',
            ]);
          });
      });
    });
    describe('error path', () => {
      it('GET ?type=non-existent - 404, not found', () => {
        return request
          .get('/api/planets?type=non-existent')
          .expect(404)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal('Not found: Type does not exist in database');
          });
      });
      it('GET ?sort_by=non-existent-criteria - 404, not found', () => {
        return request
          .get('/api/planets?sort_by=non-existent-criteria')
          .expect(404)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal(
              'Not found: Value in query does not exist in database'
            );
          });
      });
      it('GET ?order_by=non-existent-criteria - 404, not found', () => {
        return request
          .get('/api/planets?order_by=non-existent-criteria')
          .expect(404)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal(
              'Not found: Value in query does not exist in database'
            );
          });
      });
      it('POST - 400 when missing necessary keys from post req', () => {
        const vitalKeys = ['au_from_sun', 'planet_name', 'type'];
        return Promise.all(
          vitalKeys.map((key) => {
            const newPlanet = {
              planet_name: 'planetD',
              type: 'gas',
              au_from_sun: 0.6,
            };
            delete newPlanet[key];
            return request
              .post('/api/planets')
              .send(newPlanet)
              .expect(400)
              .then(({ body: { msg } }) => {
                expect(msg).to.equal(
                  'Bad request: Missing keys in post request'
                );
              });
          })
        );
      });
      it('POST - 400 when passed incorrect datatypes in post req', () => {
        const newPlanet = {
          planet_name: 'planetD',
          type: 'gas',
          au_from_sun: 'iShouldBeANumber',
        };
        return request
          .post('/api/planets')
          .send(newPlanet)
          .expect(400)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal(
              'Bad request: Invalid datatype in post request'
            );
          });
      });
      it('POST - 404 when passed non-existent type', () => {
        const newPlanet = {
          planet_name: 'planetD',
          type: 'plasma',
          au_from_sun: 1,
        };
        return request
          .post('/api/planets')
          .send(newPlanet)
          .expect(404)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal('Not found: Type does not exist in database');
          });
      });
      it('POST - 422 when passed number too large', () => {
        const newPlanet = {
          planet_name: 'planetD',
          type: 'rock',
          au_from_sun: 9999999999,
        };
        return request
          .post('/api/planets')
          .send(newPlanet)
          .expect(422)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal(
              'Unprocessable Entity: Number input too large'
            );
          });
      });
      it('PATCH PUT DELETE /planets - 405: method not allowed', () => {
        const invalidMethods = ['patch', 'put', 'delete'];
        return Promise.all(
          invalidMethods.map((method) => {
            return request[method]('/api/planets')
              .expect(405)
              .then(({ body }) => {
                expect(body.msg).to.equal('Method not allowed');
              });
          })
        );
      });
    });
  });
  describe('/api/planets/:planet_id', () => {
    describe('success path', () => {
      it('GET 200 for valid, existent id returns planet object', () => {
        return request
          .get('/api/planets/3')
          .expect(200)
          .then(({ body: { planet } }) => {
            expect(planet.planet_id).to.equal(3);
            expect(planet).to.have.keys([
              'planet_name',
              'planet_id',
              'type',
              'au_from_sun',
              'img',
              'moon_count',
              'mean_diameter_miles',
              'fun_fact',
              'mean_temp_c',
            ]);
            expect(+planet.moon_count).to.equal(4);
          });
      });
    });
    describe('error path', () => {
      it('GET - 404: for non-existent but valid id', () => {
        return request
          .get('/api/planets/99')
          .expect(404)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal('Not found: Planet not found under that id');
          });
      });
      it('GET - 400: for invalid id', () => {
        return request
          .get('/api/planets/badId')
          .expect(400)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal('Bad request: Incorrect data type for id');
          });
      });
      it('POST PUT - 405: method not allowed', () => {
        const invalidMethods = ['post', 'put'];
        return Promise.all(
          invalidMethods.map((method) => {
            return request[method]('/api/planets/3')
              .expect(405)
              .then(({ body }) => {
                expect(body.msg).to.equal('Method not allowed');
              });
          })
        );
      });
    });
  });
  describe('/api/moons', () => {
    describe('success path', () => {
      it('GET - 200, returns array of planet objects', () => {
        return request
          .get('/api/moons')
          .expect(200)
          .then(({ body: { moons } }) => {
            expect(moons).to.have.length(6);
            moons.forEach((moon) => {
              expect(moon).to.include.all.keys([
                'moon_id',
                'moon_name',
                'planet_name',
                'planet_au_from_sun',
              ]);
            });
          });
      });
      it("GET - 200, sort order defaults to planet's au_from_sun asc", () => {
        return request
          .get('/api/moons')
          .expect(200)
          .then(({ body: { moons } }) => {
            expect(moons).to.be.sortedBy('planet_au_from_sun', {
              descending: false,
            });
          });
      });
      it('GET ?sort_by - 200 when passed valid sort_by criteria', () => {
        const validSortBys = ['moon_name', 'planet_name', 'planet_au_from_sun'];
        // note to self: `/api/planets?sort_by=moon_name` goes to 500
        return Promise.all(
          validSortBys.map((sort_criteria) => {
            return request
              .get(`/api/moons?sort_by=${sort_criteria}`)
              .expect(200)
              .then(({ body: { moons } }) => {
                expect(moons).to.be.sortedBy(sort_criteria, {
                  descending: false,
                });
              });
          })
        );
      });
      it('GET ?order_by - 200 and desc results when passed desc to order_by query', () => {
        return request
          .get('/api/moons?order_by=desc')
          .expect(200)
          .then(({ body: { moons } }) => {
            expect(moons).to.be.sortedBy('planet_au_from_sun', {
              descending: true,
            });
          });
      });
      it('GET ?non_existent_key - 200 and ignores non-existent keys', () => {
        return request
          .get('/api/moons?non_existent_key=nothing')
          .expect(200)
          .then(({ body: { moons } }) => {
            expect(moons).to.have.length(6);
          });
      });
    });
    describe('error path', () => {
      it('GET ?sort_by=non-existent-criteria - 404, not found', () => {
        return request
          .get('/api/moons?sort_by=non-existent-criteria')
          .expect(404)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal(
              'Not found: Value in query does not exist in database'
            );
          });
      });
      it('GET ?order_by=non-existent-criteria - 404, not found', () => {
        return request
          .get('/api/moons?order_by=non-existent-criteria')
          .expect(404)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal(
              'Not found: Value in query does not exist in database'
            );
          });
      });
      it('PATCH DELETE PUT POST /api - 405: method not allowed', () => {
        const invalidMethods = ['post', 'patch', 'put', 'delete'];
        return Promise.all(
          invalidMethods.map((method) => {
            return request[method]('/api/moons')
              .expect(405)
              .then(({ body }) => {
                expect(body.msg).to.equal('Method not allowed');
              });
          })
        );
      });
    });
  });
  describe('/api/users', () => {
    describe('success path', () => {
      it('GET - 200, returns array of user objects', () => {
        return request
          .get('/api/users')
          .expect(200)
          .then(({ body: { users } }) => {
            expect(users).to.have.length(3);
            users.forEach((user) => {
              expect(user).to.include.all.keys([
                'username',
                'avatar_url',
                'stars',
              ]);
            });
          });
      });
    });
  });
  describe('/api/users/:username', () => {
    describe('success path', () => {
      it('GET - 200, returns the requested user', () => {
        return request
          .get('/api/users/Brian Cox')
          .expect(200)
          .then(({ body: { user } }) => {
            expect(user).to.eql({
              username: 'Brian Cox',
              avatar_url:
                'https://c.files.bbci.co.uk/37B6/production/_110026241_mediaitem110026240.jpg',
              stars: 2,
            });
          });
      });
      it('PATCH - 200, increments the requested users stars', () => {
        return request
          .patch('/api/users/Brian Cox')
          .send({ inc_stars: 1 })
          .expect(200)
          .then(({ body: { user } }) => {
            expect(user).to.eql({
              username: 'Brian Cox',
              avatar_url:
                'https://c.files.bbci.co.uk/37B6/production/_110026241_mediaitem110026240.jpg',
              stars: 3,
            });
          });
      });
      it('PATCH - 200, user is unchanged when inc_stars is 0', () => {
        return request
          .patch('/api/users/Brian Cox')
          .send({ inc_stars: 0 })
          .expect(200)
          .then(({ body: { user } }) => {
            expect(user).to.eql({
              username: 'Brian Cox',
              avatar_url:
                'https://c.files.bbci.co.uk/37B6/production/_110026241_mediaitem110026240.jpg',
              stars: 2,
            });
          });
      });
    });
    describe('error path', () => {
      it('GET non-existent username - 404, not found', () => {
        return request
          .get('/api/users/Not a username')
          .expect(404)
          .then(({ body }) => {
            expect(body.msg).to.equal(
              'Not found: Username is not in the database'
            );
          });
      });
      it('PATCH non-existent username - 404, not found', () => {
        return request
          .patch('/api/users/Not a username')
          .send({ inc_stars: 1 })
          .expect(404)
          .then(({ body }) => {
            expect(body.msg).to.equal(
              'Not found: Username is not in the database'
            );
          });
      });
      it('PATCH no inc_stars on body - 400, bad request', () => {
        return request
          .patch('/api/users/Brian Cox')
          .send({})
          .expect(400)
          .then(({ body }) => {
            expect(body.msg).to.equal('Bad request: inc_stars not provided');
          });
      });
      it('PATCH non-integer inc_stars - 400, bad request', () => {
        return request
          .patch('/api/users/Brian Cox')
          .send({ inc_stars: 'not a number' })
          .expect(400)
          .then(({ body }) => {
            expect(body.msg).to.equal(
              'Bad request: Invalid datatype in post request'
            );
          });
      });
    });
  });
  describe('/api/reset', () => {
    describe('success path', () => {
      it('POST - 200, responds with a success message', () => {
        return request
          .post('/api/reset')
          .expect(200)
          .then(({ body: { msg } }) => {
            expect(msg).to.equal('db seeded ok');
          });
      });
      it('POST - 200, data is reset', () => {
        let testPlanet;
        return connection('planets')
          .insert({ planet_name: 'test planet', type: 'gas', au_from_sun: 1 })
          .returning('*')
          .then(([insertedPlanet]) => {
            testPlanet = insertedPlanet;
            return request.post('/api/reset').expect(200);
          })
          .then(() => {
            return connection('planets')
              .first('*')
              .where({ planet_id: testPlanet.planet_id });
          })
          .then((removedPlanet) => {
            expect(removedPlanet).to.equal(undefined);
          });
      });
    });
  });
});
