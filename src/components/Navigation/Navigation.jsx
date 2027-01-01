import { NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';
import { UserMenu } from '../UserMenu/UserMenu';
import css from './Navigation.module.css';
export function Navigation({ user, logout, busy }) {
  return (
    <nav className={css.nav} aria-label="Phonebook">
      <NavLink to={user ? '/contacts' : '/login'} className={css.brand}>
        <span aria-hidden="true">P</span> Phonebook
      </NavLink>
      {user ? (
        <UserMenu email={user.email} logout={logout} busy={busy} />
      ) : (
        <div className={css.links}>
          <NavLink to="/login">Sign in</NavLink>
          <NavLink to="/register">Register</NavLink>
        </div>
      )}
    </nav>
  );
}
Navigation.propTypes = {
  user: PropTypes.shape({ email: PropTypes.string.isRequired }),
  logout: PropTypes.func.isRequired,
  busy: PropTypes.bool.isRequired,
};
