// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { describe, expect, it } from 'vitest';

import { Conflict, DomainError, Forbidden, NotFound, Unauthorized } from './errors.js';

describe('domain errors', () => {
  it.each([
    [new NotFound('course:1'), 'not_found', 'NotFound'],
    [new Unauthorized(), 'unauthorized', 'Unauthorized'],
    [new Forbidden('order.refund'), 'forbidden', 'Forbidden'],
    [new Conflict('duplicate'), 'conflict', 'Conflict'],
  ])('keeps a stable code and name: %s', (error, code, name) => {
    expect(error).toBeInstanceOf(DomainError);
    expect(error.code).toBe(code);
    expect(error.name).toBe(name);
  });
});
