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
    .filter((string) => string.length > 0);
}

module.exports = convertToObject;
