'use strict';

/**
 * @param {string} sourceString
 *
 * @return {object}
 */

function convertToObject(sourceString) {
  let array = sourceString.split(';');
  let arrayWithoutTabs = array.map((item) => item.trim());
  let arrayWithoutEmptpy = arrayWithoutTabs.filter((item) => item !== '');
  let resultArray = arrayWithoutEmptpy.map((item) => item.split(':'));
  let finalArray = resultArray.map((item) => item.map((value) => value.trim()));
  let objResult = Object.fromEntries(finalArray);

  return objResult;
}

module.exports = convertToObject;
