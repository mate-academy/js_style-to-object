'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const cssProperties = sourceString
    .split(';')
    .map((a) => {
      return a.split(':');
    });

  return cssProperties.reduce((acummulator, currentValue) => {
    if (!currentValue[0] || !currentValue[1]) {
      return acummulator;
    }

    return {
      ...acummulator,
      [currentValue[0]
      .replaceAll('\n', '')
      .trim()]: currentValue[1].trim(),
    };
  }, {});
}

module.exports = convertToObject;
