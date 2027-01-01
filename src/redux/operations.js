import { createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../api';
function contact({ id, name, number }) {
  if (id == null || !name || number == null) throw new Error('Invalid contact');
  return { id: String(id), name, phone: String(number) };
}
const settings = {
  condition: (_, { getState }) => !getState().contacts.isLoading,
};
export const fetchContacts = createAsyncThunk(
  'contacts/fetchAll',
  async () => (await api('/contacts')).map(contact),
  settings
);
export const addContact = createAsyncThunk(
  'contacts/addContact',
  async ({ name, phone }) =>
    contact(await api('/contacts', 'POST', { name, number: phone })),
  settings
);
export const deleteContact = createAsyncThunk(
  'contacts/deleteContact',
  async id => {
    await api('/contacts/' + encodeURIComponent(id), 'DELETE');
    return id;
  },
  settings
);
