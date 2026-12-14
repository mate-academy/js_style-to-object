'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  // write your code here
  const entries = sourceString
    .split(';')
    .filter((declaration) => declaration.includes(':'))
    .map((declaration) => {
      const colonIndex = declaration.indexOf(':');

      return [
        declaration.slice(0, colonIndex).trim(),
        declaration.slice(colonIndex + 1).trim(),
      ];
    })
    .filter(([property, value]) => property && value);

  return Object.fromEntries(entries);
}

module.exports = convertToObject;
