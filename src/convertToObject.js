'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const entries = sourceString
    .split(';')
    .filter((e) => e.trim())
    .map((rule) => {
      const colonIndex = rule.indexOf(':');
      const key = rule.slice(0, colonIndex).trim();
      const value = rule.slice(colonIndex + 1).trim();

      return [key, value];
    });

  return Object.fromEntries(entries);
}

module.exports = convertToObject;
