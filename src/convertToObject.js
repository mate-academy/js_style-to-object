'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 *
 */

function convertToObject(sourceString) {
  const result = {};
  const parseString = sourceString
    .trim()
    .split(';')
    .filter((item) => item.trim() !== '');

  parseString.map((i) => {
    const key = i.split(':')[0].trim();
    const value = i.split(':')[1].trim();

    result[key] = value;
  });

  return result;
}

module.exports = convertToObject;
