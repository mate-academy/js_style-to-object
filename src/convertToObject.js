'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const stringObject = sourceString.split(';');
  const result = {};

  for (const o of stringObject) {
    const key = o.split(':').map((part) => part.trim());

    result[key[0]] = key[1];
  }

  return result;
}

module.exports = convertToObject;
