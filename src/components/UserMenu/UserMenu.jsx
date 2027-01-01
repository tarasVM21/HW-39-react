import PropTypes from 'prop-types';
import css from './UserMenu.module.css';
export function UserMenu({ email, logout, busy }) {
  return (
    <div className={css.bar}>
      <span>{email}</span>
      <button type="button" onClick={logout} disabled={busy}>
        Logout
      </button>
    </div>
  );
}
UserMenu.propTypes = {
  email: PropTypes.string.isRequired,
  logout: PropTypes.func.isRequired,
  busy: PropTypes.bool.isRequired,
};
