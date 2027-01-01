'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { compareNumericAnswers } = require('../grading.js');

test('compares plain numeric answers with the existing one-percent tolerance', () => {
  assert.equal(compareNumericAnswers('10', '10.05'), true);
  assert.equal(compareNumericAnswers('10', '10.2'), false);
  assert.equal(compareNumericAnswers('-5', '-5.04'), true);
  assert.equal(compareNumericAnswers('0', '0'), true);
});

test('converts equivalent units within a dimension', () => {
  assert.equal(compareNumericAnswers('100 cm', '1 m'), true);
  assert.equal(compareNumericAnswers('1.5 km', '1500 metres'), true);
  assert.equal(compareNumericAnswers('500 g', '0.5 kg'), true);
  assert.equal(compareNumericAnswers('120 seconds', '2 min'), true);
  assert.equal(compareNumericAnswers('1000 mL', '1 L'), true);
  assert.equal(compareNumericAnswers('0 °C', '273.15 K'), true);
  assert.equal(compareNumericAnswers('32 °F', '0 °C'), true);
  assert.equal(compareNumericAnswers('1 °C', '273.15 K'), false);
  assert.equal(compareNumericAnswers('36 km/h', '10 m/s'), true);
  assert.equal(compareNumericAnswers('50%', '0.5 ratio'), true);
});

test('rejects incompatible dimensions even when the numeric values match', () => {
  assert.equal(compareNumericAnswers('10 m', '10 s'), false);
  assert.equal(compareNumericAnswers('5 kg', '5 g'), false);
  assert.equal(compareNumericAnswers('10 N', '10 J'), false);
  assert.equal(compareNumericAnswers('1', '1 kg'), false);
});

test('fails closed for unknown or ambiguous units', () => {
  assert.equal(compareNumericAnswers('5 widgets', '5 widgets'), false);
  assert.equal(compareNumericAnswers('10 furlongs', '10 m'), false);
  assert.equal(compareNumericAnswers('10 m', '10 unknown'), false);
  assert.equal(compareNumericAnswers('10 M', '10 m'), false);
  assert.equal(compareNumericAnswers('10 S', '10 s'), false);
});

test('returns null for non-numeric text so the existing text grader can handle it', () => {
  assert.equal(compareNumericAnswers('photosynthesis', 'photo synthesis'), null);
  assert.equal(compareNumericAnswers('about five', '5'), null);
});

test('supports decimal commas and scientific notation', () => {
  assert.equal(compareNumericAnswers('1,5 m', '150 cm'), true);
  assert.equal(compareNumericAnswers('1e3 g', '1 kg'), true);
});
