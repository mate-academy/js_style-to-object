'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const stringObject = sourceString.split(';');
  const stylesObject = {};

  stringObject.forEach((o) => {
    const key = o.split(':').map((part) => part.trim());

    if (key[0] && key[1]) {
      stylesObject[key[0]] = key[1];
    }
  });

  return stylesObject;
}

module.exports = convertToObject;
