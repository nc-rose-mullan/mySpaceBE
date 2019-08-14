process.env.NODE_ENV = "test";

const { expect } = require("chai");
const supertest = require("supertest");
const app = require("../app");
const connection = require("../db/connection");

const request = supertest(app);

describe.only("/api", () => {
  beforeEach(() => connection.seed.run());
  after(() => connection.destroy());
  describe("success path", () => {
    it("GET 200: returns object", () => {
      return request
        .get("/api")
        .expect(200)
        .then(({ body }) => {
          expect(body.endpoints).to.be.an("object");
        });
    });
  });
  describe("error path", () => {
    it("GET /bad-url - 404: page not found", () => {
      return request
        .get("/bad-url")
        .expect(404)
        .then(({ body }) => {
          expect(body.msg).to.equal("Path not found");
        });
    });
    it("PATCH DELETE PUT POST /api - 405: method not allowed", () => {
      const invalidMethods = ["post", "patch", "put", "delete"];
      return Promise.all(
        invalidMethods.map(method => {
          return request[method]("/api")
            .expect(405)
            .then(({ body }) => {
              expect(body.msg).to.equal("Method not allowed");
            });
        })
      );
    });
  });
  describe("/planets", () => {
    describe("success path", () => {
      it("GET /planets - 200, returns array of planet objects", () => {
        return request
          .get("/api/planets")
          .expect(200)
          .then(({ body: { planets } }) => {
            expect(planets).to.have.length(8);
            planets.forEach(planet => {
              expect(planet).to.include.all.keys([
                "planet_id",
                "name",
                "type",
                "au_from_sun"
              ]);
            });
          });
      });
      it("GET /planets - 200, planet objs contain moon_count", () => {
        return request
          .get("/api/planets")
          .expect(200)
          .then(({ body: { planets } }) => {
            planets.forEach(planet => {
              expect(planet).to.include.any.keys(["moon_count"]);
              if (planet.name === "Jupiter")
                expect(planet.moon_count).to.equal(2);
            });
          });
      });
    });
    describe("error path", () => {});
  });
});
