'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const result = {};

  const declarations = styles.split(';');

  for (const declaration of declarations) {
    if (declaration.trim() === '') {
      continue;
    }

    const [property, value] = declaration.split(':');

    result[property.trim()] = value.trim();
  }

  return result;
}

module.exports = convertToObject;
