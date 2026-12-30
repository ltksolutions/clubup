// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { type ClientSession } from 'mongodb';
import { describe, expect, it } from 'vitest';

import { sessionOptions } from './client.js';

describe('sessionOptions', () => {
  it('leaves the key out when there is no session', () => {
    expect(sessionOptions()).toEqual({});
    expect('session' in sessionOptions(undefined)).toBe(false);
  });

  it('passes the session to the driver', () => {
    const session = {} as ClientSession;
    expect(sessionOptions(session).session).toBe(session);
  });
});
