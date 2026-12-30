// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { describe, expect, it } from 'vitest';

import { mapToClubUpProfile } from './profile-mapping.js';

describe('mapToClubUpProfile', () => {
  it('uses safe defaults when claims are missing', () => {
    expect(mapToClubUpProfile({ sub: 'person-1' })).toEqual({
      sportupPersonId: 'person-1',
      name: '',
      email: '',
      emailVerified: false,
      picture: null,
      locale: 'sk-SK',
      timezone: 'Europe/Bratislava',
      roles: [],
      birthDate: null,
      verified: false,
    });
  });

  it('maps roles and drops unknown claims', () => {
    const profile = mapToClubUpProfile({
      sub: 'person-1',
      sportup_roles: ['sportup:user', 'clubup:admin'],
      internal_note: 'noise',
    });
    expect(profile.roles).toEqual(['student', 'admin']);
    expect(profile).not.toHaveProperty('internal_note');
  });
});
