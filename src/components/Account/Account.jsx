import { useState } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { authenticate } from '../../api';
import css from './Account.module.css';
export function Account({ register, onSuccess }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const submit = async e => {
    e.preventDefault();
    if (pending) return;
    const fields = new FormData(e.currentTarget);
    const data = {
      email: fields.get('email').trim(),
      password: fields.get('password'),
    };
    if (register) {
      data.name = fields.get('name').trim();
      if (!data.name) return setError('Enter your name.');
    }
    setPending(true);
    setError('');
    try {
      onSuccess(await authenticate(register, data));
    } catch (err) {
      setError(err.message);
      setPending(false);
    }
  };
  return (
    <div className={css.card}>
      <div className={css.icon} aria-hidden="true">
        <span>+</span>
        <span>@</span>
        <span>✦</span>
      </div>
      <h1>{register ? 'Create account' : 'Welcome back'}</h1>
      <p>
        {register
          ? 'Keep your contact list in one place.'
          : 'Sign in to your private phonebook.'}
      </p>
      <form onSubmit={submit}>
        {register && (
          <label>
            Name
            <input
              name="name"
              type="text"
              autoComplete="nickname"
              required
              maxLength={70}
              placeholder="Alex"
            />
          </label>
        )}
        <label>
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="name@example.com"
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete={register ? 'new-password' : 'current-password'}
            minLength={register ? 7 : 1}
            required
            placeholder={
              register ? 'At least 7 characters' : 'Enter your password'
            }
          />
        </label>
        {error && <div role="alert">{error}</div>}
        <button type="submit" disabled={pending}>
          {pending ? 'Please wait…' : register ? 'Create account' : 'Sign in'}
        </button>
      </form>
      <p>
        {register ? 'Already registered?' : 'New here?'}{' '}
        <Link to={register ? '/login' : '/register'}>
          {register ? 'Sign in' : 'Create account'}
        </Link>
      </p>
      <small>GoIT learning API. Use test details and a unique password.</small>
    </div>
  );
}
Account.propTypes = {
  register: PropTypes.bool.isRequired,
  onSuccess: PropTypes.func.isRequired,
};
