'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const declarations = sourceString.split(';');

  return declarations.reduce((styleDeclarations, declaration) => {
    if (declaration.trim() === '') {
      return styleDeclarations;
    }

    const parts = declaration.split(':');
    const key = parts[0].trim();
    const value = parts[1].trim();

    return {
      ...styleDeclarations,
      [key]: value,
    };
  }, {});
}

module.exports = convertToObject;
