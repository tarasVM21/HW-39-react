import { store } from './store';
import { fetchContacts, addContact, deleteContact } from './operations';
import { selectContacts } from './selectors';
import { api, authenticate, remember, hasSession } from '../api';
const original = global.fetch;
const timeout = AbortSignal.timeout;
beforeEach(() => {
  global.fetch = jest.fn();
  AbortSignal.timeout = () => new AbortController().signal;
  store.dispatch({ type: 'session/reset' });
  remember('');
});
afterEach(() => {
  global.fetch = original;
  AbortSignal.timeout = timeout;
  remember('');
});
const reply = data =>
  global.fetch.mockResolvedValueOnce({
    ok: true,
    status: 200,
    json: async () => data,
  });
test('private contacts require sign in', async () => {
  await expect(api('/contacts')).rejects.toThrow('sign in');
  expect(global.fetch).not.toHaveBeenCalled();
});
test('register, refresh, load, add, remove and logout', async () => {
  const user = { name: 'Alex', email: 'alex@example.test' };
  reply({ user, token: 'example' });
  expect(await authenticate(true, { ...user, password: 'test-value' })).toEqual(
    user
  );
  expect(global.fetch.mock.calls[0][0]).toMatch(/users\/signup$/);
  reply(user);
  expect(await api('/users/current')).toEqual(user);
  reply([]);
  await store.dispatch(fetchContacts());
  expect(global.fetch.mock.calls[2][1].headers.Authorization).toBe(
    'Bearer example'
  );
  reply({ id: 'c', name: 'Zoe', number: '12345' });
  await store.dispatch(addContact({ name: 'Zoe', phone: '12345' }));
  expect(JSON.parse(global.fetch.mock.calls[3][1].body).number).toBe('12345');
  expect(selectContacts(store.getState())[0].phone).toBe('12345');
  reply({});
  await store.dispatch(deleteContact('c'));
  expect(selectContacts(store.getState())).toHaveLength(0);
  reply({});
  await api('/users/logout', 'POST');
  remember('');
  expect(hasSession()).toBe(false);
});
test('expired session clears the token', async () => {
  remember('example');
  global.fetch.mockResolvedValueOnce({ ok: false, status: 401 });
  await expect(api('/users/current')).rejects.toThrow('401');
  expect(hasSession()).toBe(false);
});
test('login, reload and reset', async () => {
  reply({ user: { email: 'test@example.test' }, token: 'mock' });
  await authenticate(false, {});
  expect(global.fetch.mock.calls[0][0]).toMatch(/users\/login$/);
  reply([{ id: 1, name: 'Alex', number: '1234' }]);
  await store.dispatch(fetchContacts());
  expect(selectContacts(store.getState())).toHaveLength(1);
  store.dispatch({ type: 'session/reset' });
  expect(selectContacts(store.getState())).toHaveLength(0);
});
