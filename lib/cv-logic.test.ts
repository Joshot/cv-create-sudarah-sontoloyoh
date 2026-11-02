import test from 'node:test';
import assert from 'node:assert/strict';
import { createEmptyCV, formatPeriod, getMonthLabel } from './storage';

test('createEmptyCV returns completely empty fields and default toggles', () => {
  const cv = createEmptyCV('Financial Analyst 2026');
  assert.equal(cv.title, 'Financial Analyst 2026');
  assert.equal(cv.personal.fullName, '');
  assert.equal(cv.personal.email, '');
  assert.equal(cv.personal.links.length, 0);
  assert.equal(cv.experience.length, 0);
  assert.equal(cv.education.length, 0);
  assert.equal(cv.skills.length, 0);
  assert.equal(cv.projects.length, 0);
  assert.equal(cv.toggles.experience, true);
  assert.equal(cv.toggles.education, true);
});

test('getMonthLabel converts month values to short names', () => {
  assert.equal(getMonthLabel('01'), 'Jan');
  assert.equal(getMonthLabel('12'), 'Dec');
  assert.equal(getMonthLabel('unknown'), 'unknown');
});

test('formatPeriod formats start and end dates accurately', () => {
  assert.equal(formatPeriod('01', '2024', '12', '2025', false), 'Jan 2024 - Dec 2025');
  assert.equal(formatPeriod('03', '2023', '', '', true), 'Mar 2023 - Present');
  assert.equal(formatPeriod('', '2020', '', '2024', false), '2020 - 2024');
  assert.equal(formatPeriod('', '', '', '', false), '');
});
