import { describe, it, expect } from 'vitest';
import timetable from '../data/timetable.json';

function isLateTime(time) {
  if (typeof time !== 'string') return false;
  const start = time.split(' - ')[0].trim();
  const match = /^(\d{1,2}):(\d{2})$/.exec(start);
  if (!match) return false;
  const minutes = Number(match[1]) * 60 + Number(match[2]);
  return minutes > 15 * 60 + 30;
}

describe('Calendar timetable data', () => {
  it('has periods with required fields', () => {
    expect(Array.isArray(timetable.periods)).toBe(true);
    expect(timetable.periods.length).toBeGreaterThan(0);

    const period = timetable.periods[0];
    expect(period).toHaveProperty('day');
    expect(period).toHaveProperty('session');
    expect(period).toHaveProperty('time');
    expect(period).toHaveProperty('subject');
    expect(period).toHaveProperty('class');
  });

  it('has title in both languages', () => {
    expect(timetable.title.en).toBe('Timetable');
    expect(timetable.title.vi).toBe('Thời Khoá Biểu');
  });

  it('has morning and afternoon labels', () => {
    expect(timetable.morningLabel.en).toBe('Morning');
    expect(timetable.morningLabel.vi).toBe('Sáng');
    expect(timetable.afternoonLabel.en).toBe('Afternoon');
    expect(timetable.afternoonLabel.vi).toBe('Chiều');
  });

  it('has days in both languages', () => {
    expect(timetable.days.en.Mon).toBe('Mon');
    expect(timetable.days.vi.Mon).toBe('Thứ 2');
    expect(timetable.days.en.Sun).toBe('Sun');
    expect(timetable.days.vi.Sun).toBe('CN');
  });

  it('contains periods for both classes 1 and 3', () => {
    const classes = new Set(timetable.periods.map((p) => p.class));
    expect(classes.has(1)).toBe(true);
    expect(classes.has(3)).toBe(true);
  });

  it('contains periods for all days of the week', () => {
    const days = new Set(timetable.periods.map((p) => p.day));
    expect(days.has('Mon')).toBe(true);
    expect(days.has('Tue')).toBe(true);
    expect(days.has('Wed')).toBe(true);
    expect(days.has('Thu')).toBe(true);
    expect(days.has('Fri')).toBe(true);
    expect(days.has('Sat')).toBe(true);
    expect(days.has('Sun')).toBe(true);
  });
});

describe('Calendar isLateTime logic', () => {
  it('returns false for times at or before 15:30', () => {
    expect(isLateTime('14:55 - 15:30')).toBe(false);
    expect(isLateTime('15:30 - 16:00')).toBe(false);
    expect(isLateTime('07:00 - 07:35')).toBe(false);
    expect(isLateTime('14:00 - 14:35')).toBe(false);
  });

  it('returns true for times after 15:30', () => {
    expect(isLateTime('15:35 - 16:10')).toBe(true);
  });

  it('returns false for non-string input', () => {
    expect(isLateTime(null)).toBe(false);
    expect(isLateTime(undefined)).toBe(false);
    expect(isLateTime(123)).toBe(false);
  });

  it('returns false for malformed time strings', () => {
    expect(isLateTime('invalid')).toBe(false);
    expect(isLateTime('')).toBe(false);
  });

  it('correctly identifies late times in timetable data', () => {
    const latePeriods = timetable.periods.filter((p) => isLateTime(p.time));
    expect(latePeriods.length).toBeGreaterThan(0);
    latePeriods.forEach((p) => {
      const start = p.time.split(' - ')[0].trim();
      const [hours, minutes] = start.split(':').map(Number);
      const totalMinutes = hours * 60 + minutes;
      expect(totalMinutes).toBeGreaterThan(15 * 60 + 30);
    });
  });
});

describe('Calendar session filtering', () => {
  it('filters periods by day and session', () => {
    const morningMon = timetable.periods.filter(
      (p) => p.day === 'Mon' && p.session === 'morning'
    );
    expect(morningMon.length).toBeGreaterThan(0);

    const afternoonMon = timetable.periods.filter(
      (p) => p.day === 'Mon' && p.session === 'afternoon'
    );
    expect(afternoonMon.length).toBeGreaterThan(0);
  });

  it('filters periods by class', () => {
    const class1 = timetable.periods.filter((p) => p.class === 1);
    expect(class1.length).toBeGreaterThan(0);

    const class3 = timetable.periods.filter((p) => p.class === 3);
    expect(class3.length).toBeGreaterThan(0);
  });
});
