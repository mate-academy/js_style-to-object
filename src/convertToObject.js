'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  return sourceString
    .split(';')
    .map((style) => style.trim())
    .filter((style) => style !== '')
    .reduce((result, style) => {
      const [key, value] = style.split(':');

      result[key.trim()] = value.trim();

      return result;
    }, {});
}

module.exports = convertToObject;
