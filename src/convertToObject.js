'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const styles = {};

  sourceString
    .split(';')
    .map((declaration) => declaration.trim())
    .filter((declaration) => declaration.includes(':'))
    .forEach((declaration) => {
      const [property, ...valueParts] = declaration.split(':');

      styles[property.trim()] = valueParts.join(':').trim();
    });

  return styles;
}

module.exports = convertToObject;
