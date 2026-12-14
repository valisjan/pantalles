import test from 'node:test';
import assert from 'node:assert/strict';
import { christmasFigures, christmasGreeting, decorationFor, isChristmasSeason } from '../../src/domain/season.js';

const on = (date, time = '12:00') => new Date(`${date}T${time}:00`);

test('la decoració de Nadal va de l\'1 de desembre al 7 de gener, tots dos inclosos', () => {
  assert.equal(isChristmasSeason(on('2026-11-30', '23:59')), false);
  assert.equal(isChristmasSeason(on('2026-12-01', '00:00')), true);
  assert.equal(isChristmasSeason(on('2026-12-31')), true);
  assert.equal(isChristmasSeason(on('2027-01-07', '23:59')), true);
  assert.equal(isChristmasSeason(on('2027-01-08', '00:00')), false);
  assert.equal(isChristmasSeason(on('2026-09-11')), false);
});

test('l\'adreça de la pantalla la pot treure o forçar', () => {
  assert.equal(decorationFor(on('2026-12-14')), 'nadal');
  assert.equal(decorationFor(on('2026-12-14'), 'cap'), '');
  assert.equal(decorationFor(on('2026-09-11')), '');
  assert.equal(decorationFor(on('2026-09-11'), 'nadal'), 'nadal');
  assert.equal(decorationFor(on('2026-09-11'), 'altra'), '');
});

test('el trineu passa fins a Nadal i els Reis arriben a l\'estrella el 6 de gener', () => {
  assert.deepEqual(christmasFigures(on('2026-12-01', '00:00')), { sleigh: true, kings: 0 });
  assert.deepEqual(christmasFigures(on('2026-12-19')), { sleigh: true, kings: 0.5 });
  assert.deepEqual(christmasFigures(on('2026-12-25', '23:59')), { sleigh: true, kings: 24 / 36 });
  assert.deepEqual(christmasFigures(on('2026-12-26', '00:00')), { sleigh: false, kings: 25 / 36 });
  assert.deepEqual(christmasFigures(on('2027-01-06')), { sleigh: false, kings: 1 });
  assert.deepEqual(christmasFigures(on('2027-01-07')), { sleigh: false, kings: 1 });
  // Forçada fora de dates, per provar-la.
  assert.deepEqual(christmasFigures(on('2026-09-11')), { sleigh: true, kings: 0.5 });
});

test('la salutació diu Nadal i l\'any que ve, i al gener l\'any nou', () => {
  assert.deepEqual(christmasGreeting(on('2026-12-24')), { title: 'Bon Nadal', subtitle: 'i bon any 2027' });
  assert.deepEqual(christmasGreeting(on('2027-01-02')), { title: 'Bon any 2027', subtitle: '' });
});
