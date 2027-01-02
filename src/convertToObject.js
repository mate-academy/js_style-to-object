'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const declarations = sourceString.split(';');

  return declarations.reduce((result, declaration) => {
    if (declaration.trim() === '') {
      return result;
    }

    const parts = declaration.split(':');

    result[parts[0].trim()] = parts[1].trim();

    return result;
  }, {});
}

module.exports = convertToObject;
module.exports = convertToObject;
