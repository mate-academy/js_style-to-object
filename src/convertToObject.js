'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  // write your code here
  return sourceString
    .split(';')
    .reduce((styles, declaration) => {
      const colonIndex = declaration.indexOf(':');

      if (colonIndex === -1) {
        return styles;
      }

      const property = declaration.slice(0, colonIndex).trim();
      const value = declaration.slice(colonIndex + 1).trim();

      if (property && value) {
        styles[property] = value;
      }

      return styles;
    }, {});
}

module.exports = convertToObject;
