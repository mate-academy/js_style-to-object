'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  return sourceString
    .split(';')
    .map((declaration) => declaration.split(':'))
    .filter(([property, ...valueParts]) => {
      return property.trim() && valueParts.join(':').trim();
    })
    .reduce((styles, [property, ...valueParts]) => {
      return {
        ...styles,
        [property.trim()]: valueParts.join(':').trim(),
      };
    }, {});
}

module.exports = convertToObject;
