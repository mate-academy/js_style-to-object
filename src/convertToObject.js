'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const pairs = sourceString.split(';');
  const result = {};

  for (const pair of pairs) {
    if (!pair.trim()) {
      continue;
    }

    const [key, value] = pair.split(':');

    result[key.trim()] = value.trim();
  }

  return result;
}
module.exports = convertToObject;
