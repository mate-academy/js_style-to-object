'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const declarations = sourceString
    .split(';')
    .map((declaration) => declaration.trim())
    .filter((declaration) => declaration.length);

  const cssStyles = declarations.reduce((styles, declaration) => {
    const [property, value] = declaration.split(':');
    const cleanProperty = property.trim();
    const cleanValue = value.trim();

    styles[cleanProperty] = cleanValue;

    return styles;
  }, {});

  return cssStyles;
}

module.exports = convertToObject;
