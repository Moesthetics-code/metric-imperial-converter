const chai = require('chai');
let assert = chai.assert;
const ConvertHandler = require('../controllers/convertHandler.js');

suite('Unit Tests', function() {

  let convertHandler = new ConvertHandler();

  // getNum
  test('1. Read whole number input', function() {
    assert.equal(convertHandler.getNum('32L'), 32);
  });

  test('2. Read decimal number input', function() {
    assert.equal(convertHandler.getNum('3.5kg'), 3.5);
  });

  test('3. Read fractional input', function() {
    assert.equal(convertHandler.getNum('1/2km'), 0.5);
  });

  test('4. Read fractional input with decimal', function() {
    assert.equal(convertHandler.getNum('2.5/5kg'), 0.5);
  });

  test('5. Invalid double fraction returns "invalid number"', function() {
    assert.equal(convertHandler.getNum('3/2/3kg'), 'invalid number');
  });

  test('6. No number defaults to 1', function() {
    assert.equal(convertHandler.getNum('kg'), 1);
  });

  // getUnit
  test('7. Read valid input unit', function() {
    const units = ['gal','l','mi','km','lbs','kg','GAL','L','MI','KM','LBS','KG'];
    const expected = ['gal','L','mi','km','lbs','kg','gal','L','mi','km','lbs','kg'];
    units.forEach((u, i) => {
      assert.equal(convertHandler.getUnit('1' + u), expected[i]);
    });
  });

  test('8. Invalid unit returns "invalid unit"', function() {
    assert.equal(convertHandler.getUnit('32g'), 'invalid unit');
  });

  // getReturnUnit
  test('9. Return unit for gal is L', function() {
    assert.equal(convertHandler.getReturnUnit('gal'), 'L');
  });

  test('10. Return unit for L is gal', function() {
    assert.equal(convertHandler.getReturnUnit('L'), 'gal');
  });

  test('11. Return unit for mi is km', function() {
    assert.equal(convertHandler.getReturnUnit('mi'), 'km');
  });

  test('12. Return unit for km is mi', function() {
    assert.equal(convertHandler.getReturnUnit('km'), 'mi');
  });

  test('13. Return unit for lbs is kg', function() {
    assert.equal(convertHandler.getReturnUnit('lbs'), 'kg');
  });

  test('14. Return unit for kg is lbs', function() {
    assert.equal(convertHandler.getReturnUnit('kg'), 'lbs');
  });

  // spellOutUnit
  test('15. Spell out all valid units', function() {
    const pairs = [
      ['gal','gallons'], ['L','liters'], ['mi','miles'],
      ['km','kilometers'], ['lbs','pounds'], ['kg','kilograms']
    ];
    pairs.forEach(([unit, spelled]) => {
      assert.equal(convertHandler.spellOutUnit(unit), spelled);
    });
  });

  // convert
  test('16. Convert gal to L, lbs to kg, mi to km and vice versa', function() {
    assert.approximately(convertHandler.convert(1, 'gal'), 3.78541, 0.00001);
    assert.approximately(convertHandler.convert(1, 'L'),   0.26417, 0.00001);
    assert.approximately(convertHandler.convert(1, 'lbs'), 0.45359, 0.00001);
    assert.approximately(convertHandler.convert(1, 'kg'),  2.20462, 0.00001);
    assert.approximately(convertHandler.convert(1, 'mi'),  1.60934, 0.00001);
    assert.approximately(convertHandler.convert(1, 'km'),  0.62137, 0.00001);
  });

});