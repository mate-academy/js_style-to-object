'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const stylesObject = {};

  const declarations = sourceString.split(';');

  declarations.forEach((declaration) => {
    if (declaration.trim() === '') {
      return;
    }

    const [property, value] = declaration.split(':');

    stylesObject[property.trim()] = value.trim();
  });

  return stylesObject;
}

module.exports = convertToObject;
