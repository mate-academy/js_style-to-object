'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const styles = sourceString.split(';');

  const convertedStyles = styles.reduce((acc, style) => {
    const separatorIndex = style.indexOf(':');

    if (separatorIndex === -1) {
      return acc;
    }

    const property = style.slice(0, separatorIndex).trim();
    const value = style.slice(separatorIndex + 1).trim();

    if (!property || !value) {
      return acc;
    }

    return {
      ...acc,
      [property]: value,
    };
  }, {});

  return convertedStyles;
}

module.exports = convertToObject;
