exports.createRef = (array, columnForKey, columnForValue) => {
  return array.reduce((acc, currPlanet) => {
    acc[currPlanet[columnForKey]] = currPlanet[columnForValue];
    return acc;
  }, {});
};

exports.formatData = (arrayToFormat, refObj, keyToReplace, newKey) => {
  return arrayToFormat.map(element => {
    const elementCopy = { ...element };
    elementCopy[newKey] = refObj[elementCopy[keyToReplace]];
    delete elementCopy[keyToReplace];
    return elementCopy;
  });
};
