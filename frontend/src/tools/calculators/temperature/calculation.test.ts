import assert from 'node:assert/strict';
import {
  allFromUnit,
  convertTemperature,
  formatTemp,
  shareResultText,
  temperatureScales,
} from './calculation';
import { kelvinFromUnit, parseTempInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function close(actual: number, expected: number, digits = 5): void {
  const eps = 10 ** -digits;
  assert.ok(
    Math.abs(actual - expected) <= eps * Math.max(1, Math.abs(expected)),
    `expected ${expected}, got ${actual}`,
  );
}

close(convertTemperature(0, 'celsius', 'fahrenheit'), 32);
close(convertTemperature(100, 'celsius', 'fahrenheit'), 212);
close(convertTemperature(32, 'fahrenheit', 'celsius'), 0);
close(convertTemperature(98.6, 'fahrenheit', 'celsius'), 37);
close(convertTemperature(0, 'celsius', 'kelvin'), 273.15);
close(convertTemperature(300, 'kelvin', 'celsius'), 26.85);
close(convertTemperature(0, 'kelvin', 'fahrenheit'), -459.67);
close(convertTemperature(0, 'kelvin', 'rankine'), 0);

close(convertTemperature(0, 'celsius', 'rankine'), 491.67);
close(convertTemperature(100, 'celsius', 'rankine'), 671.67);
close(convertTemperature(100, 'celsius', 'reaumur'), 80);
close(convertTemperature(0, 'celsius', 'romer'), 7.5);
close(convertTemperature(100, 'celsius', 'delisle'), 0);
close(convertTemperature(0, 'celsius', 'delisle'), 150);
close(convertTemperature(100, 'celsius', 'newton'), 33);

// Round-trip via Kelvin
for (const unit of [
  'celsius',
  'fahrenheit',
  'kelvin',
  'rankine',
  'reaumur',
  'romer',
  'delisle',
  'newton',
] as const) {
  const sample = unit === 'delisle' ? 50 : 20;
  const k = temperatureScales[unit].toKelvin(sample);
  close(temperatureScales[unit].fromKelvin(k), sample, 8);
}

assert.ok(kelvinFromUnit(-274, 'celsius').ok === false);
assert.ok(kelvinFromUnit(-273.15, 'celsius').ok);
assert.ok(kelvinFromUnit(-1, 'kelvin').ok === false);
assert.ok(kelvinFromUnit(0, 'kelvin').ok);
// Delisle above ~559.725°De is below absolute zero
assert.ok(kelvinFromUnit(560, 'delisle').ok === false);
assert.ok(kelvinFromUnit(-40, 'celsius').ok); // valid negative °C

assert.equal(parseTempInput('').blank, true);
assert.equal(parseTempInput('-40').value, -40);

{
  const a = allFromUnit(0, 'celsius');
  close(a.fahrenheit, 32);
  close(a.kelvin, 273.15);
  assert.match(shareResultText(a), /273\.15/);
}

{
  const a = allFromUnit(WORKED_EXAMPLE.inputs.value, WORKED_EXAMPLE.inputs.from);
  assert.equal(a.celsius, WORKED_EXAMPLE.outputs.celsius);
  assert.equal(a.fahrenheit, WORKED_EXAMPLE.outputs.fahrenheit);
  assert.ok(Math.abs(a.kelvin - WORKED_EXAMPLE.outputs.kelvin) < 1e-6);
  assert.ok(Math.abs(a.rankine - WORKED_EXAMPLE.outputs.rankine) < 1e-6);
  assert.equal(a.reaumur, WORKED_EXAMPLE.outputs.reaumur);
  assert.ok(Math.abs(a.romer - WORKED_EXAMPLE.outputs.romer) < 1e-6);
  assert.equal(a.delisle, WORKED_EXAMPLE.outputs.delisle);
  assert.equal(a.newton, WORKED_EXAMPLE.outputs.newton);
  assert.equal(formatTemp(a.fahrenheit), WORKED_EXAMPLE.outputs.displayFahrenheit);
  assert.equal(formatTemp(a.kelvin), WORKED_EXAMPLE.outputs.displayKelvin);
}

console.log('temperature calculation.test.ts: ok');
