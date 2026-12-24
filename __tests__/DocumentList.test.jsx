import { describe, it, expect } from 'vitest';
import { canAccess } from '../components/authUtils';
import documents from '../data/documents.json';

describe('DocumentList role-based access', () => {
  it('has documents with required fields', () => {
    expect(Array.isArray(documents)).toBe(true);
    expect(documents.length).toBeGreaterThan(0);

    const doc = documents[0];
    expect(doc).toHaveProperty('id');
    expect(doc).toHaveProperty('title');
    expect(doc).toHaveProperty('file');
    expect(doc).toHaveProperty('requiredRole');
  });

  it('documents have roles student, teacher, and admin', () => {
    const roles = new Set(documents.map((d) => d.requiredRole));
    expect(roles.has('student')).toBe(true);
    expect(roles.has('teacher')).toBe(true);
    expect(roles.has('admin')).toBe(true);
  });

  it('student can access student-role documents', () => {
    const studentDocs = documents.filter((d) => canAccess('student', d.requiredRole));
    const studentOnlyDocs = documents.filter((d) => d.requiredRole === 'student');
    expect(studentDocs.length).toBe(studentOnlyDocs.length);
  });

  it('student cannot access teacher-role documents', () => {
    const teacherDocs = documents.filter((d) => d.requiredRole === 'teacher');
    teacherDocs.forEach((doc) => {
      expect(canAccess('student', doc.requiredRole)).toBe(false);
    });
  });

  it('student cannot access admin-role documents', () => {
    const adminDocs = documents.filter((d) => d.requiredRole === 'admin');
    adminDocs.forEach((doc) => {
      expect(canAccess('student', doc.requiredRole)).toBe(false);
    });
  });

  it('teacher can access student and teacher documents', () => {
    const teacherDocs = documents.filter((d) => canAccess('teacher', d.requiredRole));
    const expectedDocs = documents.filter(
      (d) => d.requiredRole === 'student' || d.requiredRole === 'teacher'
    );
    expect(teacherDocs.length).toBe(expectedDocs.length);
  });

  it('teacher cannot access admin documents', () => {
    const adminDocs = documents.filter((d) => d.requiredRole === 'admin');
    adminDocs.forEach((doc) => {
      expect(canAccess('teacher', doc.requiredRole)).toBe(false);
    });
  });

  it('admin can access all documents', () => {
    documents.forEach((doc) => {
      expect(canAccess('admin', doc.requiredRole)).toBe(true);
    });
  });

  it('unauthenticated user cannot access any document', () => {
    documents.forEach((doc) => {
      expect(canAccess(null, doc.requiredRole)).toBe(false);
      expect(canAccess('', doc.requiredRole)).toBe(false);
    });
  });

  it('documents have titles in both languages', () => {
    documents.forEach((doc) => {
      expect(typeof doc.title).toBe('object');
      expect(doc.title.en).toBeTruthy();
      expect(doc.title.vi).toBeTruthy();
    });
  });

  it('documents have valid file URLs', () => {
    documents.forEach((doc) => {
      expect(doc.file).toMatch(/^\/files\//);
    });
  });
});
