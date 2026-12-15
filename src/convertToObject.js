'use strict';

function convertToObject(stylesString) {
  const stylesByProperty = {};

  const rules = stylesString.split(';');

  rules.forEach((rule) => {
    const colonIndex = rule.indexOf(':');

    if (colonIndex === -1) {
      return;
    }

    const property = rule.slice(0, colonIndex).replace(/\s/g, '');
    const value = rule.slice(colonIndex + 1).trim();

    if (property && value) {
      stylesByProperty[property] = value;
    }
  });

  return stylesByProperty;
}

module.exports = convertToObject;
