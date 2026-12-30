// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { describe, expect, it } from 'vitest';

import { can, PERMISSIONS, type Permission } from './permissions.js';

const ALL = Object.keys(PERMISSIONS) as Permission[];

function allowedFor(...roles: Parameters<typeof can>[0]): Permission[] {
  return ALL.filter((permission) => can(roles, permission));
}

describe('can', () => {
  it('denies everything without a role', () => {
    expect(allowedFor()).toEqual([]);
  });

  it('allows everything to an admin', () => {
    expect(allowedFor('admin')).toEqual(ALL);
  });

  it('gives a student only published content and own records', () => {
    expect(allowedFor('student')).toEqual([
      'course.read.published',
      'test_attempt.start',
      'test_attempt.submit',
      'enrollment.read.own',
      'order.read.own',
      'order.create',
      'certificate.read.own',
    ]);
  });

  it('keeps publishing, refunds and audit for admins only', () => {
    for (const permission of ['course.publish', 'order.refund', 'audit.read'] as const) {
      expect(can(['student', 'instructor', 'content_manager'], permission)).toBe(false);
    }
  });

  it('allows an action when any of the roles allows it', () => {
    expect(can(['student', 'instructor'], 'webinar.create')).toBe(true);
  });
});
