'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  return sourceString
    .split(';')
    .filter((style) => style.trim())
    .reduce((styles, style) => {
      const [key, value] = style.split(':');

      return {
        ...styles,
        [key.trim()]: value.trim(),
      };
    }, {});
}

module.exports = convertToObject;
