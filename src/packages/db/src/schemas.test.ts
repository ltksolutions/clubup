// SPDX-FileCopyrightText: 2026 Ján Letko / LTK Solutions
// SPDX-License-Identifier: EUPL-1.2

import { ObjectId } from 'mongodb';
import { describe, expect, it } from 'vitest';

import { AuditEntrySchema } from './audit/schema.js';
import { CoursePricingSchema, CourseSchema } from './courses/schema.js';
import { EnrollmentSchema } from './enrollments/schema.js';

const now = new Date('2026-12-30T10:00:00Z');

const pricing = {
  fullCourseCents: 4900,
  level1Cents: null,
  groupLicenseCents: null,
  groupLicenseSeats: null,
  mentorPackageCents: null,
  currency: 'EUR',
  vatIncluded: true,
};

describe('AuditEntrySchema', () => {
  const entry = {
    _id: new ObjectId(),
    actor: 'person-1',
    actorRoles: ['admin'],
    action: 'course.publish',
    target: { type: 'course', id: 'course-1' },
    timestamp: now,
    ipAddress: null,
    userAgent: null,
  };

  it('accepts an entry with and without context', () => {
    expect(AuditEntrySchema.parse(entry)).toEqual(entry);
    const withContext = { ...entry, context: { before: { state: 'draft' }, attempt: 2 } };
    expect(AuditEntrySchema.parse(withContext)).toEqual(withContext);
  });

  it('rejects a string instead of an ObjectId', () => {
    expect(AuditEntrySchema.safeParse({ ...entry, _id: 'abc' }).success).toBe(false);
  });
});

describe('CoursePricingSchema', () => {
  it('accepts whole non-negative cents only', () => {
    expect(CoursePricingSchema.parse(pricing)).toEqual(pricing);
    for (const fullCourseCents of [-1, 49.9, '4900']) {
      expect(CoursePricingSchema.safeParse({ ...pricing, fullCourseCents }).success).toBe(false);
    }
  });
});

describe('document schemas', () => {
  it('reject an empty document', () => {
    expect(CourseSchema.safeParse({}).success).toBe(false);
    expect(EnrollmentSchema.safeParse({}).success).toBe(false);
  });
});
