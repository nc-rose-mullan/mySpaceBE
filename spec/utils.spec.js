const { expect } = require("chai");
const { createRef, formatData } = require("../db/utils/utils.js");

describe("createRef", () => {
  it("returns empty obj for empty array", () => {
    expect(createRef([])).to.eql({});
  });
  it("returns name-planet_id obj for single itemed array", () => {
    expect(
      createRef([{ name: "planetA", planet_id: 1 }], "name", "planet_id")
    ).to.eql({
      planetA: 1
    });
  });
  it("returns name-planet_id obj for multiple-itemed array", () => {
    expect(
      createRef(
        [{ name: "planetA", planet_id: 2 }, { name: "planetB", planet_id: 3 }],
        "name",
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
    const moonInput = [{ name: "moonA", orbits: "planetA" }];
    const refObj = { planetA: 1 };
    const keyToReplace = "orbits";
    const newKey = "planet_id";
    expect(formatData(moonInput, refObj, keyToReplace, newKey)).to.eql([
      { name: "moonA", planet_id: 1 }
    ]);
  });
  it("returns formatted array when passed arr of multiple objs", () => {
    const moonInput = [
      { name: "moonA", orbits: "planetA" },
      { name: "moonB", orbits: "planetB" }
    ];
    const refObj = { planetA: 1, planetB: 2 };
    const keyToReplace = "orbits";
    const newKey = "planet_id";
    expect(formatData(moonInput, refObj, keyToReplace, newKey)).to.eql([
      { name: "moonA", planet_id: 1 },
      { name: "moonB", planet_id: 2 }
    ]);
  });
  it("returns formatted array when passed arr of multiple objs", () => {
    const moonInput = [{ name: "moonA", orbits: "planetA" }];
    const moonInputCopy = [{ name: "moonA", orbits: "planetA" }];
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
