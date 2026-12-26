function convertToObject(sourceString) {
  return sourceString
    .split(';')
    .map(declaration => declaration.trim())
    .filter(declaration => declaration.length > 0)
    .map(declaration => declaration.split(':'))
    .reduce((styles, [property, value]) => {
      styles[property.trim()] = value.trim();

      return styles;
    }, {});
}

module.exports = convertToObject;
