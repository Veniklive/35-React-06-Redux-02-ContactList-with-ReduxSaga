import { contactsState } from '../../model/initialContacts';
import ACTION_TYPES from '../actions/actionsTypes';

const initialState = contactsState;

export default function contactsReducer (
  state = { contacts: initialState, isPending: false, error: null },
  { type, payload }
) {
  switch (type) {
    case ACTION_TYPES.POST_CONTACT_SUCCESS:
      return {
        ...state,
        contacts: [...state.contacts, payload],
        isPending: false,
      };

    case ACTION_TYPES.PUT_CONTACT_SUCCESS:
      return {
        ...state,
        contacts: state.contacts.map(item =>
          item.id === payload.id ? payload : item
        ),
        isPending: false,
      };

    case ACTION_TYPES.DELETE_CONTACT_SUCCESS:
      return {
        ...state,
        contacts: state.contacts.filter(contact => contact.id !== payload),
        isPending: false,
      };

    case ACTION_TYPES.GET_CONTACTS_SUCCESS:
      return {
        ...state,
        contacts: [...payload],
        isPending: false,
      };

    case ACTION_TYPES.PUT_CONTACT_REQUEST:
    case ACTION_TYPES.GET_CONTACTS_REQUEST:
    case ACTION_TYPES.POST_CONTACT_REQUEST:
    case ACTION_TYPES.DELETE_CONTACT_REQUEST:
      return {
        ...state,
        isPending: true,
      };

    case ACTION_TYPES.PUT_CONTACT_ERROR:
    case ACTION_TYPES.GET_CONTACTS_ERROR:
    case ACTION_TYPES.POST_CONTACT_ERROR:
    case ACTION_TYPES.DELETE_CONTACT_ERROR:
      return {
        ...state,
        isPending: false,
        error: payload,
      };
    default:
      return state;
  }
}
