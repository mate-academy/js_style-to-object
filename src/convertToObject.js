'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const parsedEntry = sourceString
    .split(';')
    .filter((style) => style.trim().length > 0)
    .map((style) => {
      const [key, value] = style.split(':');

      return [key?.trim(), value?.trim()];
    });

  return Object.fromEntries(parsedEntry);
}

module.exports = convertToObject;
