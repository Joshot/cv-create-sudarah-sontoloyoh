import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDateRange } from './cv-logic';
import { getBlankCV } from './sample-data';

test('getBlankCV returns empty personal info and default toggles', () => {
  const blank = getBlankCV();
  assert.equal(blank.personal.fullName, '');
  assert.equal(blank.personal.email, '');
  assert.equal(blank.toggles.experience, true);
  assert.equal(blank.experience.length, 0);
  assert.equal(blank.education.length, 0);
});

test('formatDateRange formats dates cleanly', () => {
  assert.equal(formatDateRange('November 2025', 'Now', true), 'November 2025 - Now');
  assert.equal(formatDateRange('2021', '2025', false), '2021 - 2025');
  assert.equal(formatDateRange('', '', false), '');
});
