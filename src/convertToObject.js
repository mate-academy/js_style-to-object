'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  return sourceString
    .split(';')
    .map((direction) => direction.trim())
    .filter((direction) => direction !== '')
    .reduce((style, direction) => {
      const [property, value] = direction.split(':');

      return {
        ...style,
        [property.trim()]: value.trim(),
      };
    }, {});
}

module.exports = convertToObject;
