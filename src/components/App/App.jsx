import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { api, hasSession, remember } from '../../api';
import { Contacts } from '../Contacts/Contacts';
import { Navigation } from '../Navigation/Navigation';
import { Account } from '../Account/Account';
import css from './App.module.css';
export function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(hasSession);
  const [logoutPending, setLogoutPending] = useState(false);
  const dispatch = useDispatch();
  const busy = useSelector(s => s.contacts.isLoading);
  useEffect(() => {
    let active = true;
    const clear = () => {
      setUser(null);
      dispatch({ type: 'session/reset' });
    };
    window.addEventListener('sessionexpired', clear);
    if (hasSession())
      api('/users/current')
        .then(profile => {
          if (active) setUser(profile);
        })
        .catch(() => {
          if (active) remember('');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    else setLoading(false);
    return () => {
      active = false;
      window.removeEventListener('sessionexpired', clear);
    };
  }, [dispatch]);
  async function logout() {
    setLogoutPending(true);
    try {
      await api('/users/logout', 'POST');
    } catch {
      /* Clear the local session even when offline. */
    } finally {
      remember('');
      dispatch({ type: 'session/reset' });
      setUser(null);
      setLogoutPending(false);
    }
  }
  if (loading || logoutPending)
    return (
      <p role="status" className={css.center}>
        Updating session…
      </p>
    );
  return (
    <HashRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Navigation user={user} logout={logout} busy={busy} />
      <main className={css.main}>
        <Routes>
          <Route
            path="/register"
            element={
              user ? (
                <Navigate replace to="/contacts" />
              ) : (
                <Account key="new" register onSuccess={setUser} />
              )
            }
          />
          <Route
            path="/login"
            element={
              user ? (
                <Navigate replace to="/contacts" />
              ) : (
                <Account key="login" register={false} onSuccess={setUser} />
              )
            }
          />
          <Route
            path="/contacts"
            element={user ? <Contacts /> : <Navigate replace to="/login" />}
          />
          <Route
            path="*"
            element={<Navigate replace to={user ? '/contacts' : '/login'} />}
          />
        </Routes>
      </main>
    </HashRouter>
  );
}
