'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  // write your code here
  return Object.fromEntries(
    sourceString
      .split(';')
      .map((style) => style.trim())
      .filter((style) => style !== '')
      .map((style) => style.split(':').map((part) => part.trim())),
  );
}

module.exports = convertToObject;
