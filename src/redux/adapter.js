import { createEntityAdapter } from '@reduxjs/toolkit';

export const contactsAdapter = createEntityAdapter();
export const contactSelectors = contactsAdapter.getSelectors(
  state => state.contacts
);
