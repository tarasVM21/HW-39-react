import { createSelector } from '@reduxjs/toolkit';

import { contactSelectors } from './adapter';
export const selectContacts = contactSelectors.selectAll;
export const selectFilter = state => state.filter;
export const selectIsLoading = state => state.contacts.isLoading;
export const selectError = state => state.contacts.error;

export const selectVisibleContacts = createSelector(
  [selectContacts, selectFilter],
  (contacts, filter) => {
    const query = filter.trim().toLowerCase();
    if (!query) return contacts;
    const digits = query.replace(/\D/g, '');
    const isPhone = digits && !/\p{L}/u.test(query);
    return contacts.filter(
      ({ name, phone }) =>
        name.toLowerCase().includes(query) ||
        (isPhone && phone.replace(/\D/g, '').includes(digits))
    );
  }
);

export const selectSortedContacts = createSelector(
  [selectVisibleContacts],
  list =>
    [...list].sort((a, b) =>
      a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
    )
);
export const selectCountLabel = createSelector(
  [selectContacts, selectVisibleContacts],
  (all, shown) =>
    shown.length === all.length
      ? String(all.length)
      : shown.length + ' / ' + all.length
);
