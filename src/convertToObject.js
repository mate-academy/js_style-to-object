'use strict';

/**
 * @param {string} stylesString
 *
 * @returns {Object}
 */
function convertToObject(stylesString) {
  const styles = stylesString.split(';');

  return styles.reduce((result, style) => {
    const [property, value] = style.split(':');

    if (!property || !value) {
      return result;
    }

    const camelProperty = property
      .trim()
      .replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());

    result[camelProperty] = value.trim();

    return result;
  }, {});
}

module.exports = convertToObject;
