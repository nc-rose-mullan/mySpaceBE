const { expect } = require("chai");
const { createRef } = require("../db/utils/utils.js");

describe("createRef", () => {
  it("returns empty obj for empty array", () => {
    expect(createRef([])).to.eql({});
  });
  it("returns name-id obj for single itemed array", () => {
    expect(
      createRef(
        [{ planet_name: "planetA", planet_id: 1 }],
        "planet_name",
        "planet_id"
      )
    ).to.eql({
      planetA: 1
    });
  });
  it("returns name-id obj for multiple-itemed array", () => {
    expect(
      createRef(
        [
          { planet_name: "planetA", planet_id: 2 },
          { planet_name: "planetB", planet_id: 3 }
        ],
        "planet_name",
        "planet_id"
      )
    ).to.eql({
      planetA: 2,
      planetB: 3
    });
  });
});
