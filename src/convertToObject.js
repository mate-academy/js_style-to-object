'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 *
 */

function convertToObject(sourceString) {
  const styleList = {};
  const parseString = sourceString
    .split(';')
    .filter((item) => item.trim() !== '');

  parseString.forEach((i) => {
    const key = i.split(':')[0].trim();
    const value = i.split(':')[1].trim();

    styleList[key] = value;
  });

  return styleList;
}

module.exports = convertToObject;
