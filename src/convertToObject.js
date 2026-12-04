'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const properties = sourceString.split(';');
  const result = {};

  properties.forEach((property) => {
    const spacePosition = property.indexOf(':');
    const key = property.slice(0, spacePosition).trim();
    const value = property.slice(spacePosition + 1).trim();

    if (key) {
      result[key] = value;
    }
  });

  return result;
}

module.exports = convertToObject;
