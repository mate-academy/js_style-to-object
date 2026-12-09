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
    .reduce((stylesObject, style) => {
      const [key, value] = style.split(':');

      return {
        ...stylesObject,
        [key.trim()]: value.trim(),
      };
    }, {});
}

module.exports = convertToObject;
