// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { Forbidden, Unauthorized } from '@clubup/db';
import { describe, expect, it } from 'vitest';

import { createGuards, type AuthSession } from './guards.js';

function guardsFor(session: AuthSession | null) {
  return createGuards(() => Promise.resolve(session));
}

const student: AuthSession = { user: { sportupPersonId: 'person-1', roles: ['student'] } };

describe('createGuards', () => {
  it('rejects a visitor without a session', async () => {
    const guards = guardsFor(null);
    await expect(guards.requireSession()).rejects.toBeInstanceOf(Unauthorized);
    await expect(guards.requirePermission('course.read.published')).rejects.toBeInstanceOf(
      Unauthorized
    );
    await expect(guards.requireRole('student')).rejects.toBeInstanceOf(Unauthorized);
  });

  it('returns the session when the user is allowed', async () => {
    const guards = guardsFor(student);
    await expect(guards.requireSession()).resolves.toBe(student);
    await expect(guards.requirePermission('order.create')).resolves.toBe(student);
    await expect(guards.requireRole('student')).resolves.toBe(student);
  });

  it('rejects a signed-in user without the permission or role', async () => {
    const guards = guardsFor(student);
    await expect(guards.requirePermission('order.refund')).rejects.toBeInstanceOf(Forbidden);
    await expect(guards.requireRole('admin')).rejects.toBeInstanceOf(Forbidden);
  });
});
