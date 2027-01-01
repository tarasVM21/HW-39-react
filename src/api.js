const base = 'https://connections-api.goit.global';
const sessionKey = 'phonebook:' + process.env.PUBLIC_URL;
let token = '';
try {
  token = sessionStorage.getItem(sessionKey) || '';
} catch {}
export const hasSession = () => Boolean(token);
export function remember(value) {
  token = value;
  try {
    if (value) sessionStorage.setItem(sessionKey, value);
    else sessionStorage.removeItem(sessionKey);
  } catch {}
}
export async function api(path, method = 'GET', body, auth = true) {
  const headers = { Accept: 'application/json' };
  if (auth) {
    if (!token) throw new Error('Please sign in first.');
    headers.Authorization = 'Bearer ' + token;
  }
  if (body) headers['Content-Type'] = 'application/json';
  const response = await fetch(base + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout?.(16000),
  });
  if (!response.ok) {
    if (response.status === 401 && auth) {
      remember('');
      window.dispatchEvent(new Event('sessionexpired'));
    }
    if (!auth)
      throw new Error(
        path.endsWith('signup')
          ? 'Check the details or try signing in if this email is in use.'
          : 'Check your email and password.'
      );
    throw new Error('Request failed (HTTP ' + response.status + ').');
  }
  if (
    response.status === 204 ||
    method === 'DELETE' ||
    path === '/users/logout'
  )
    return null;
  return response.json();
}
export async function authenticate(isNew, data) {
  const result = await api(
    isNew ? '/users/signup' : '/users/login',
    'POST',
    data,
    false
  );
  if (!result?.token || !result.user?.email)
    throw new Error('The sign-in response was incomplete.');
  remember(result.token);
  return result.user;
}
