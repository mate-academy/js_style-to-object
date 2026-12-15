'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */

function convertToObject(sourceString) {
  return Object.fromEntries(
    sourceString
      .split(';')
      .map((pair) => pair.trim())
      .filter((pair) => pair !== '')
      .map((pair) => pair.split(':'))
      .map((pair) => pair.map((value) => value.trim()))
  );
}

module.exports = convertToObject;
