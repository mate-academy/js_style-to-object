'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const sourceArray = sourceString.split(';');

  const parsedEntry = sourceArray.map((style) => {
    const [key, value] = style.split(':');

    return [key?.trim(), value?.trim()];
  });

  const parsedData = Object.fromEntries(parsedEntry);

  return parsedData;
}

module.exports = convertToObject;
