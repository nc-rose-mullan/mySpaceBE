const { expect } = require("chai");
const { createRef, formatData } = require("../db/utils/utils.js");

describe("createRef", () => {
  it("returns empty obj for empty array", () => {
    expect(createRef([])).to.eql({});
  });
  it("returns name-planet_id obj for single itemed array", () => {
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
  it("returns name-planet_id obj for multiple-itemed array", () => {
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

describe("formatData", () => {
  it("returns formatted array when passed arr of single obj", () => {
    const moonInput = [{ moon_name: "moonA", orbits: "planetA" }];
    const refObj = { planetA: 1 };
    const keyToReplace = "orbits";
    const newKey = "planet_id";
    expect(formatData(moonInput, refObj, keyToReplace, newKey)).to.eql([
      { moon_name: "moonA", planet_id: 1 }
    ]);
  });
  it("returns formatted array when passed arr of multiple objs", () => {
    const moonInput = [
      { moon_name: "moonA", orbits: "planetA" },
      { moon_name: "moonB", orbits: "planetB" }
    ];
    const refObj = { planetA: 1, planetB: 2 };
    const keyToReplace = "orbits";
    const newKey = "planet_id";
    expect(formatData(moonInput, refObj, keyToReplace, newKey)).to.eql([
      { moon_name: "moonA", planet_id: 1 },
      { moon_name: "moonB", planet_id: 2 }
    ]);
  });
  it("returns formatted array when passed arr of multiple objs", () => {
    const moonInput = [{ moon_name: "moonA", orbits: "planetA" }];
    const moonInputCopy = [{ moon_name: "moonA", orbits: "planetA" }];
    const refObj = { planetA: 1 };
    const keyToReplace = "orbits";
    const newKey = "planet_id";
    formatData(moonInput, refObj, keyToReplace, newKey);
    expect(moonInput).to.eql(moonInputCopy);
    moonInput.forEach((moon, index) => {
      expect(moon).to.eql(moonInputCopy[index]);
    });
  });
});
