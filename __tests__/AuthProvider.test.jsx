import { describe, it, expect } from 'vitest';
import { canAccess } from '../components/authUtils';

describe('AuthProvider.canAccess', () => {
  it('allows access when user role meets required role', () => {
    expect(canAccess('admin', 'student')).toBe(true);
    expect(canAccess('admin', 'teacher')).toBe(true);
    expect(canAccess('teacher', 'student')).toBe(true);
  });

  it('denies access when user role is below required role', () => {
    expect(canAccess('student', 'teacher')).toBe(false);
    expect(canAccess('student', 'admin')).toBe(false);
    expect(canAccess('teacher', 'admin')).toBe(false);
  });

  it('denies access when roles are missing', () => {
    expect(canAccess('', 'student')).toBe(false);
    expect(canAccess('student', '')).toBe(false);
    expect(canAccess(null, 'student')).toBe(false);
    expect(canAccess('student', null)).toBe(false);
    expect(canAccess(undefined, 'student')).toBe(false);
    expect(canAccess('student', undefined)).toBe(false);
  });

  it('allows access when roles are equal', () => {
    expect(canAccess('student', 'student')).toBe(true);
    expect(canAccess('teacher', 'teacher')).toBe(true);
    expect(canAccess('admin', 'admin')).toBe(true);
  });
});

describe('AuthProvider.roleRank', () => {
  const ROLE_RANK = { student: 0, teacher: 1, admin: 2 };

  it('ranks student lower than teacher', () => {
    expect(ROLE_RANK.student).toBeLessThan(ROLE_RANK.teacher);
  });

  it('ranks teacher lower than admin', () => {
    expect(ROLE_RANK.teacher).toBeLessThan(ROLE_RANK.admin);
  });

  it('ranks admin highest', () => {
    expect(ROLE_RANK.admin).toBeGreaterThan(ROLE_RANK.student);
    expect(ROLE_RANK.admin).toBeGreaterThan(ROLE_RANK.teacher);
  });
});
