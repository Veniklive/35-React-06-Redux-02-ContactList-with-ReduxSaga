import { put } from 'redux-saga/effects';
import api from '../api/movie-service';

import {
  getContactsRequest,
  getContactsSuccess,
  getContactsError,
  addContactRequest,
  addContactSuccess,
  addContactError,
  saveContactRequest,
  saveContactSuccess,
  saveContactError,
  deleteContactRequest,
  deleteContactSuccess,
  deleteContactError,
} from '../store/actions/contactsActions';

export function* getContactsSaga () {
  yield put(getContactsRequest());
  try {
    const contacts = yield api.get('contacts').then(({ data }) => data);
    yield put(getContactsSuccess(contacts));
  } catch (error) {
    yield put(getContactsError(error));
  }
}

export function* addContactSaga ({ payload }) {
  yield put(addContactRequest());
  try {
    const newContact = yield api
      .post('/contacts', payload)
      .then(({ data }) => data);
    yield put(addContactSuccess(newContact));
  } catch (error) {
    yield put(addContactError(error));
  }
}

export function* saveContactSaga ({ payload }) {
  yield put(saveContactRequest());
  try {
    const changedContact = yield api
      .put(`/contacts/${payload.id}`, payload)
      .then(({ data }) => data);
    yield put(saveContactSuccess(changedContact));
  } catch (error) {
    yield put(saveContactError(error));
  }
}

export function* deleteContactSaga ({ payload }) {
  yield put(deleteContactRequest());
  try {
    yield api.delete(`/contacts/${payload}`);
    yield put(deleteContactSuccess(payload));
  } catch (error) {
    yield put(deleteContactError(error));
  }
}
