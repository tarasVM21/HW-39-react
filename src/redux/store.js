import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { contactsReducer } from './contactsSlice';
import { filterReducer } from './filterSlice';
const reducer = combineReducers({
  contacts: contactsReducer,
  filter: filterReducer,
});
export const store = configureStore({
  reducer: (state, action) =>
    reducer(action.type === 'session/reset' ? undefined : state, action),
  devTools: false,
});
