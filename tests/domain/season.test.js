import test from 'node:test';
import assert from 'node:assert/strict';
import { christmasGreeting, decorationFor, isChristmasSeason } from '../../src/domain/season.js';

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

test('la salutació diu Nadal i l\'any que ve, i al gener l\'any nou', () => {
  assert.deepEqual(christmasGreeting(on('2026-12-24')), { title: 'Bon Nadal', subtitle: 'i bon any 2027' });
  assert.deepEqual(christmasGreeting(on('2027-01-02')), { title: 'Bon any 2027', subtitle: '' });
});
