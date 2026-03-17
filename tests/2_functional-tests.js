const chaiHttp = require('chai-http');
const chai = require('chai');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

suite('Functional Tests', function() {

  test('1. Convert a valid input such as 10L: GET /api/convert', function(done) {
    chai.request(server)
      .get('/api/convert?input=10L')
      .end(function(err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.initNum, 10);
        assert.equal(res.body.initUnit, 'L');
        assert.approximately(res.body.returnNum, 2.64172, 0.00001);
        assert.equal(res.body.returnUnit, 'gal');
        done();
      });
  });

  test('2. Convert an invalid input such as 32g: GET /api/convert', function(done) {
    chai.request(server)
      .get('/api/convert?input=32g')
      .end(function(err, res) {
        assert.equal(res.body, 'invalid unit');
        done();
      });
  });

  test('3. Convert an invalid number such as 3/7.2/4kg: GET /api/convert', function(done) {
    chai.request(server)
      .get('/api/convert?input=3/7.2/4kg')
      .end(function(err, res) {
        assert.equal(res.body, 'invalid number');
        done();
      });
  });

  test('4. Convert an invalid number AND unit such as 3/7.2/4kilomegagram: GET /api/convert', function(done) {
    chai.request(server)
      .get('/api/convert?input=3/7.2/4kilomegagram')
      .end(function(err, res) {
        assert.equal(res.body, 'invalid number and unit');
        done();
      });
  });

  test('5. Convert with no number such as kg: GET /api/convert', function(done) {
    chai.request(server)
      .get('/api/convert?input=kg')
      .end(function(err, res) {
        assert.equal(res.status, 200);
        assert.equal(res.body.initNum, 1);
        assert.equal(res.body.initUnit, 'kg');
        done();
      });
  });

});