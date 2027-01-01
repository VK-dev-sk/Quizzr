(function (root) {
  'use strict';

  const UNIT_ALIASES = new Map();
  const add = (dimension, scale, aliases, offset = 0) => {
    const unit = { dimension, scale, offset };
    for (const alias of aliases) UNIT_ALIASES.set(alias, unit);
  };

  // Scales convert values to the dimension's base unit. Temperature uses
  // value * scale + offset, with kelvin as its base unit.
  add('length', 1, ['m', 'metre', 'meter', 'metres', 'meters']);
  add('length', 1e-2, ['cm', 'centimetre', 'centimeter', 'centimetres', 'centimeters']);
  add('length', 1e-3, ['mm', 'millimetre', 'millimeter', 'millimetres', 'millimeters']);
  add('length', 1e3, ['km', 'kilometre', 'kilometer', 'kilometres', 'kilometers']);
  add('mass', 1, ['kg', 'kilogram', 'kilograms']);
  add('mass', 1e-3, ['g', 'gram', 'grams']);
  add('mass', 1e-6, ['mg', 'milligram', 'milligrams']);
  add('time', 1, ['s', 'sec', 'secs', 'second', 'seconds']);
  add('time', 60, ['min', 'mins', 'minute', 'minutes']);
  add('time', 3600, ['h', 'hr', 'hrs', 'hour', 'hours']);
  add('volume', 1, ['l', 'L', 'litre', 'liter', 'litres', 'liters']);
  add('volume', 1e-3, ['ml', 'mL', 'millilitre', 'milliliter', 'millilitres', 'milliliters']);
  add('area', 1, ['m2', 'm²', 'sq m', 'square metre', 'square meter']);
  add('area', 1e-4, ['cm2', 'cm²', 'sq cm', 'square centimetre', 'square centimeter']);
  add('temperature', 1, ['k', 'K', 'kelvin']);
  add('temperature', 1, ['°c', 'celsius', 'deg c', 'degrees celsius'], 273.15);
  add('temperature', 5 / 9, ['°f', 'fahrenheit', 'deg f', 'degrees fahrenheit'], 255.3722222222222);
  add('force', 1, ['n', 'N', 'newton', 'newtons']);
  add('energy', 1, ['j', 'J', 'joule', 'joules']);
  add('power', 1, ['w', 'W', 'watt', 'watts']);
  add('pressure', 1, ['pa', 'Pa', 'pascal', 'pascals']);
  add('pressure', 1000, ['kpa', 'kPa']);
  add('frequency', 1, ['hz', 'Hz', 'hertz']);
  add('speed', 1, ['m/s', 'm s-1', 'm s⁻¹']);
  add('speed', 1000 / 3600, ['km/h', 'km h-1', 'km h⁻¹']);
  add('dimensionless', 1, ['ratio']);
  add('dimensionless', 0.01, ['%', 'percent', 'percentage']);

  const NUMBER_AND_UNIT = /^\s*([+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?)\s*(.*?)\s*$/i;

  function parseNumericAnswer(value) {
    const match = String(value == null ? '' : value).match(NUMBER_AND_UNIT);
    if (!match) return null;
    const numeric = Number(match[1].replace(',', '.'));
    if (!Number.isFinite(numeric)) return null;
    const rawUnit = match[2].trim();
    if (!rawUnit) return { value: numeric, unit: null };
    const normalized = rawUnit.toLocaleLowerCase('en-US')
      .replace(/[‐‑‒–−]/g, '-')
      .replace(/\s+/g, ' ')
      .replace(/\s*([/])\s*/g, '$1');
    const unit = UNIT_ALIASES.get(rawUnit) || (rawUnit.length === 1 && rawUnit !== rawUnit.toLowerCase() ? null : UNIT_ALIASES.get(normalized));
    return { value: numeric, unit: unit || null, hasUnit: true };
  }

  // Returns true/false for numeric-looking answers. Returns null when at
  // least one answer is not numeric, allowing the caller's text grader to run.
  // Unknown units and incompatible dimensions deliberately fail closed.
  function compareNumericAnswers(studentAnswer, expectedAnswer, tolerance = 0.01) {
    const student = parseNumericAnswer(studentAnswer);
    const expected = parseNumericAnswer(expectedAnswer);
    if (!student || !expected) return null;

    const studentHasUnit = !!student.hasUnit;
    const expectedHasUnit = !!expected.hasUnit;
    if (!studentHasUnit && !expectedHasUnit) {
      return Math.abs(student.value - expected.value) <= Math.abs(expected.value) * tolerance + 1e-12;
    }
    if (!studentHasUnit || !expectedHasUnit || !student.unit || !expected.unit) return false;
    if (student.unit.dimension !== expected.unit.dimension) return false;

    const actualBase = student.value * student.unit.scale + student.unit.offset;
    const expectedBase = expected.value * expected.unit.scale + expected.unit.offset;
    const expectedMagnitude = student.unit.dimension === 'temperature'
      ? Math.abs(expectedBase - 273.15)
      : Math.abs(expectedBase);
    const allowedDifference = student.unit.dimension === 'temperature'
      ? Math.max(expectedMagnitude * tolerance, 0.01)
      : expectedMagnitude * tolerance + 1e-12;
    return Math.abs(actualBase - expectedBase) <= allowedDifference + 1e-12;
  }

  const api = Object.freeze({ parseNumericAnswer, compareNumericAnswers });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.QuizzrGrading = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
