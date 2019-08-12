exports.createRef = (array, columnForKey, columnForValue) => {
  return array.reduce((acc, currPlanet) => {
    acc[currPlanet[columnForKey]] = currPlanet[columnForValue];
    return acc;
  }, {});
};
