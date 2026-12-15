'use strict';

function convertToObject(stylesString) {
  return stylesString.split(';').reduce((result, rule) => {
    const colonIndex = rule.indexOf(':');

    if (colonIndex === -1) {
      return result;
    }

    const property = rule.slice(0, colonIndex).replace(/\s/g, '');

    const value = rule.slice(colonIndex + 1).trim();

    if (property && value) {
      result[property] = value;
    }

    return result;
  }, {});
}

module.exports = convertToObject;
