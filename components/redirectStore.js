const REDIRECT_KEY = 'redirect-after-login';

const LOGIN_PATHS = ['/student/login', '/hoc-sinh/dang-nhap'];

function normalize(path) {
  if (!path) return '';
  const withQuery = path.includes('?') ? path : path;
  const base = withQuery.split('?')[0];
  const query = withQuery.includes('?') ? withQuery.slice(base.length) : '';
  const trimmed = base.replace(/\/+$/, '') || '/';
  const needsSlash = trimmed !== '/';
  return (needsSlash ? `${trimmed}/` : trimmed) + query;
}

function isLoginPath(path) {
  if (!path) return false;
  const base = path.split('?')[0].replace(/\/+$/, '') || '/';
  return LOGIN_PATHS.some((p) => base === p || base === `${p}/`);
}

export function saveRedirect(path) {
  if (!path) return;
  if (isLoginPath(path)) return;
  try {
    window.localStorage.setItem(REDIRECT_KEY, normalize(path));
  } catch (e) {
    // ignore storage errors
  }
}

export function getRedirect() {
  try {
    const raw = window.localStorage.getItem(REDIRECT_KEY);
    if (!raw) return null;
    return isLoginPath(raw) ? null : normalize(raw);
  } catch (e) {
    return null;
  }
}

export function clearRedirect() {
  try {
    window.localStorage.removeItem(REDIRECT_KEY);
  } catch (e) {
    // ignore storage errors
  }
}
