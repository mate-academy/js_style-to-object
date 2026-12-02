'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const result = {};

  const styles = sourceString.split(';');

  styles.forEach((style) => {
    if (!style.trim()) {
      return;
    }

    const parts = style.split(':');

    const key = parts[0].trim();
    const value = parts[1].trim();

    result[key] = value;
  });

  return result;
}

module.exports = convertToObject;
