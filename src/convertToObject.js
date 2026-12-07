'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  return sourceString
    .split(';')
    .map((string) => string.trim())
    .filter((string) => string.length > 0)
    .reduce((acc, string) => {
      const key = string.slice(0, string.indexOf(':')).trim();
      const value = string.slice(string.indexOf(':') + 1).trim();

      return {
        ...acc,
        [key]: value,
      };
    }, {});
}

module.exports = convertToObject;
