"use strict";

/**
 * @param {string} sourceString
 *
 * @return {object}
 */
function convertToObject(sourceString) {
  const styleDeclarations = sourceString.split(";");
  const stylePairs = styleDeclarations.map((item) => {
    const parts = item.split(":");

    return parts.map((text) => text.trim());
  });
  const pairs = stylePairs.filter(([key, value]) => key && value);

  return Object.fromEntries(pairs);
}

module.exports = convertToObject;
