import { takeLatest, takeEvery, takeLeading } from 'redux-saga/effects';
import ACTION_TYPES from '../store/actions/actionsTypes';
import {
  getContactsSaga,
  addContactSaga,
  saveContactSaga,
  deleteContactSaga,
} from './contactSagas';

export default function* rootSaga () {
  yield takeLatest(ACTION_TYPES.GET_CONTACTS_ACTION, getContactsSaga);
  yield takeLatest(ACTION_TYPES.POST_CONTACT_ACTION, addContactSaga);
  yield takeLatest(ACTION_TYPES.PUT_CONTACT_ACTION, saveContactSaga);
  yield takeLatest(ACTION_TYPES.DELETE_CONTACT_ACTION, deleteContactSaga);
}
