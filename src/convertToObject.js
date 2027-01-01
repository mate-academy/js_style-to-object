'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const srcArray = sourceString
    .split(';')
    .map((item) => item.trim())
    .filter((item) => item !== '');
  const srcObject = {};

  srcArray.forEach((item) => {
    const colonIdx = item.indexOf(':');
    const key = item.slice(0, colonIdx).trim();
    const value = item.slice(colonIdx + 1).trim();

    srcObject[key] = value;
  });

  return srcObject;
}

module.exports = convertToObject;
