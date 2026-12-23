'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const styles = {};

  sourceString.split(';').forEach((declaration) => {
    const [property, ...valueParts] = declaration.split(':');

    if (property.trim() && valueParts.length > 0) {
      styles[property.trim()] = valueParts.join(':').trim();
    }
  });

  return styles;
}

module.exports = convertToObject;
