'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */

function convertToObject(sourceString) {
  return sourceString
    .split(';')
    .map((declaration) => declaration.split(':').map((part) => part.trim()))
    .filter(([property, value]) => property && value)
    .reduce(
      (styles, [property, value]) => ({ ...styles, [property]: value }),
      {},
    );
}

module.exports = convertToObject;
