process.env.NODE_ENV = "test";

const { expect } = require("chai");
const supertest = require("supertest");
const app = require("../app");

const request = supertest(app);

describe.only("/api", () => {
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
      it("GET /planets - 200, returns array of planets", () => {
        return request
          .get("/api/planets")
          .expect(200)
          .then(({ body }) => {
            expect(body.planets).to.have.length(8);
          });
      });
    });
    describe("error path", () => {});
  });
});
