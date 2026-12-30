// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { describe, expect, it } from 'vitest';

import { hasAnyRole, hasRole, mapRoles } from './rbac.js';

describe('mapRoles', () => {
  it('makes every SportUp user a student', () => {
    expect(mapRoles(['sportup:user'])).toEqual(['student']);
  });

  it('maps explicit ClubUp roles without duplicates', () => {
    expect(mapRoles(['sportup:user', 'clubup:student', 'clubup:instructor'])).toEqual([
      'student',
      'instructor',
    ]);
  });

  it('does not grant a role for unknown or similar claims', () => {
    expect(mapRoles([])).toEqual([]);
    expect(mapRoles(['admin', 'sportup:admin', 'clubup:admins', 'CLUBUP:ADMIN'])).toEqual([]);
  });
});

describe('hasRole and hasAnyRole', () => {
  it('checks only the roles the user has', () => {
    expect(hasRole(['student'], 'student')).toBe(true);
    expect(hasRole(['student'], 'admin')).toBe(false);
    expect(hasAnyRole(['student'], ['admin', 'student'])).toBe(true);
    expect(hasAnyRole(['student'], ['admin'])).toBe(false);
    expect(hasAnyRole(['admin'], [])).toBe(false);
  });
});
