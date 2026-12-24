import { describe, it, expect } from 'vitest';
import { validateField, validateForm } from '../components/validation';
import messages from '../data/messages.json';

describe('Validation logic', () => {
  const emailRules = [{ type: 'required' }, { type: 'email' }];
  const passwordRules = [{ type: 'required' }];
  const nameRules = [{ type: 'required' }];

  const getMessage = (key) => {
    const segments = key.split('.');
    let node = messages.vi;
    for (const seg of segments) {
      if (node == null || typeof node !== 'object') return key;
      node = node[seg];
    }
    return node == null ? key : String(node);
  };

  it('validates required email field', () => {
    const result = validateField('', emailRules, 'vi', getMessage);
    expect(result).toBe('Trường này là bắt buộc.');
  });

  it('validates non-empty email passes required', () => {
    const result = validateField('test@example.com', emailRules, 'vi', getMessage);
    expect(result).toBeNull();
  });

  it('validates invalid email format', () => {
    const result = validateField('invalid-email', emailRules, 'vi', getMessage);
    expect(result).toBe('Vui lòng nhập địa chỉ email hợp lệ.');
  });

  it('validates valid email format', () => {
    const result = validateField('user@example.com', emailRules, 'vi', getMessage);
    expect(result).toBeNull();
  });

  it('validates required password field', () => {
    const result = validateField('', passwordRules, 'vi', getMessage);
    expect(result).toBe('Trường này là bắt buộc.');
  });

  it('validates non-empty password passes required', () => {
    const result = validateField('password123', passwordRules, 'vi', getMessage);
    expect(result).toBeNull();
  });

  it('validates required name field', () => {
    const result = validateField('', nameRules, 'vi', getMessage);
    expect(result).toBe('Trường này là bắt buộc.');
  });

  it('validates non-empty name passes required', () => {
    const result = validateField('Nguyen Van A', nameRules, 'vi', getMessage);
    expect(result).toBeNull();
  });
});

describe('Form validation', () => {
  const fieldRules = {
    email: [{ type: 'required' }, { type: 'email' }],
    password: [{ type: 'required' }],
  };

  const getMessage = (key) => {
    const segments = key.split('.');
    let node = messages.vi;
    for (const seg of segments) {
      if (node == null || typeof node !== 'object') return key;
      node = node[seg];
    }
    return node == null ? key : String(node);
  };

  it('validates form with all valid fields', () => {
    const values = { email: 'test@example.com', password: 'password123' };
    const result = validateForm(values, fieldRules, 'vi', getMessage);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('validates form with missing email', () => {
    const values = { email: '', password: 'password123' };
    const result = validateForm(values, fieldRules, 'vi', getMessage);
    expect(result.valid).toBe(false);
    expect(result.errors.email).toBe('Trường này là bắt buộc.');
  });

  it('validates form with missing password', () => {
    const values = { email: 'test@example.com', password: '' };
    const result = validateForm(values, fieldRules, 'vi', getMessage);
    expect(result.valid).toBe(false);
    expect(result.errors.password).toBe('Trường này là bắt buộc.');
  });

  it('validates form with both missing fields', () => {
    const values = { email: '', password: '' };
    const result = validateForm(values, fieldRules, 'vi', getMessage);
    expect(result.valid).toBe(false);
    expect(result.errors.email).toBeTruthy();
    expect(result.errors.password).toBeTruthy();
  });
});

describe('Messages JSON', () => {
  it('has validation messages in both languages', () => {
    expect(messages.en.validation.required).toBe('This field is required.');
    expect(messages.vi.validation.required).toBe('Trường này là bắt buộc.');
    expect(messages.en.validation.invalidEmail).toBe('Please enter a valid email address.');
    expect(messages.vi.validation.invalidEmail).toBe('Vui lòng nhập địa chỉ email hợp lệ.');
  });

  it('has auth messages in both languages', () => {
    expect(messages.en.auth.loginSuccess).toBe('Logged in successfully. Welcome back!');
    expect(messages.vi.auth.loginSuccess).toBe('Đăng nhập thành công. Chào mừng bạn quay lại!');
    expect(messages.en.auth.registerSuccess).toBe('Your account has been created successfully.');
    expect(messages.vi.auth.registerSuccess).toBe('Tài khoản của bạn đã được tạo thành công.');
  });

  it('has form messages in both languages', () => {
    expect(messages.en.form.success).toBe('Operation completed successfully.');
    expect(messages.vi.form.success).toBe('Hoạt động đã hoàn tất thành công.');
  });
});
