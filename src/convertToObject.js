'use strict';

/**
 * @param {string} stylesString
 *
 * @returns {Object}
 */
function convertToObject(stylesString) {
  const stylesObject = {};

  stylesString.split(';').forEach((declaration) => {
    const colonIndex = declaration.indexOf(':');

    if (colonIndex === -1) {
      return;
    }

    const property = declaration.slice(0, colonIndex).trim();
    const value = declaration.slice(colonIndex + 1).trim();

    if (property && value) {
      stylesObject[property] = value;
    }
  });

  return stylesObject;
}

module.exports = convertToObject;
