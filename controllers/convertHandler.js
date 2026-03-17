class ConvertHandler {

  getNum(input) {
    // Extraire la partie numérique au début (avant les lettres)
    const match = input.match(/^[^a-zA-Z]*/);
    
    if (!match || match[0] === '') return 1;
    
    let numStr = match[0];

    // Double fraction invalide
    if ((numStr.match(/\//g) || []).length > 1) {
      return 'invalid number';
    }

    if (numStr.includes('/')) {
      let [num, denom] = numStr.split('/');
      if (!num || !denom || isNaN(parseFloat(num)) || isNaN(parseFloat(denom))) {
        return 'invalid number';
      }
      return parseFloat(num) / parseFloat(denom);
    }

    const result = parseFloat(numStr);
    if (isNaN(result)) return 'invalid number';

    return result;
  }

  getUnit(input) {
    // Extraire les lettres à la fin de la chaîne
    const match = input.match(/[a-zA-Z]+$/);
    if (!match) return 'invalid unit';

    let unit = match[0].toLowerCase();

    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];

    if (!validUnits.includes(unit)) {
      return 'invalid unit';
    }

    // 'l' doit être retourné en 'L' majuscule
    if (unit === 'l') return 'L';

    return unit;
  }

  getReturnUnit(initUnit) {
    const map = {
      gal: 'L',
      L: 'gal',
      mi: 'km',
      km: 'mi',
      lbs: 'kg',
      kg: 'lbs'
    };

    return map[initUnit];
  }

  spellOutUnit(unit) {
    const map = {
      gal: 'gallons',
      L: 'liters',
      mi: 'miles',
      km: 'kilometers',
      lbs: 'pounds',
      kg: 'kilograms'
    };

    return map[unit];
  }

  convert(num, unit) {
    const galToL   = 3.78541;
    const lbsToKg  = 0.453592;
    const miToKm   = 1.60934;

    const conversions = {
      gal: num * galToL,
      L:   num / galToL,
      mi:  num * miToKm,
      km:  num / miToKm,
      lbs: num * lbsToKg,
      kg:  num / lbsToKg
    };

    return parseFloat(conversions[unit].toFixed(5));
  }

  getString(initNum, initUnit, returnNum, returnUnit) {
    return `${initNum} ${this.spellOutUnit(initUnit)} converts to ${returnNum} ${this.spellOutUnit(returnUnit)}`;
  }
}

module.exports = ConvertHandler;