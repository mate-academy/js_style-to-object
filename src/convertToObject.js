'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const declarations = sourceString.split(';');

  return declarations.reduce((styles, declaration) => {
    if (declaration.trim() === '') {
      return styles;
    }

    const propertyAndValue = declaration.split(':');

    return {
      ...styles,
      [propertyAndValue[0].trim()]: propertyAndValue[1].trim(),
    };
  }, {});
}

module.exports = convertToObject;
