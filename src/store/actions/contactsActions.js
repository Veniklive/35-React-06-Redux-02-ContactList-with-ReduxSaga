import ACTION_TYPES from './actionsTypes';

export const changeOperationModeToAddition = () => {
  return {
    type: ACTION_TYPES.CHANGE_OPERATION_MODE_TO_ADDITION,
  };
};

export const choiceToEdit = id => {
  return {
    type: ACTION_TYPES.CHOICE_TO_EDIT,
    payload: id,
  };
};

export const addContactAction = contact => {
  return {
    type: ACTION_TYPES.POST_CONTACT_ACTION,
    payload: contact,
  };
};

export const addContactRequest = () => {
  return {
    type: ACTION_TYPES.POST_CONTACT_REQUEST,
  };
};

export const addContactSuccess = contact => {
  return {
    type: ACTION_TYPES.POST_CONTACT_SUCCESS,
    payload: contact,
  };
};

export const addContactError = error => {
  return {
    type: ACTION_TYPES.POST_CONTACT_ERROR,
    payload: error,
  };
};

export const saveContactAction = contact => {
  return {
    type: ACTION_TYPES.PUT_CONTACT_ACTION,
    payload: contact,
  };
};

export const saveContactRequest = () => {
  return {
    type: ACTION_TYPES.PUT_CONTACT_REQUEST,
  };
};

export const saveContactSuccess = payload => {
  return {
    type: ACTION_TYPES.PUT_CONTACT_SUCCESS,
    payload,
  };
};

export const saveContactError = error => {
  return {
    type: ACTION_TYPES.PUT_CONTACT_ERROR,
    payload: error,
  };
};

export const deleteContactAction = id => {
  return {
    type: ACTION_TYPES.DELETE_CONTACT_ACTION,
    payload: id,
  };
};

export const deleteContactRequest = () => {
  return {
    type: ACTION_TYPES.DELETE_CONTACT_REQUEST,
  };
};

export const deleteContactSuccess = payload => {
  return {
    type: ACTION_TYPES.DELETE_CONTACT_SUCCESS,
    payload,
  };
};

export const deleteContactError = error => {
  return {
    type: ACTION_TYPES.DELETE_CONTACT_ERROR,
    payload: error,
  };
};

export const getContactsAction = () => {
  return {
    type: ACTION_TYPES.GET_CONTACTS_ACTION,
  };
};

export const getContactsRequest = () => {
  return {
    type: ACTION_TYPES.GET_CONTACTS_REQUEST,
  };
};

export const getContactsSuccess = contacts => {
  return {
    type: ACTION_TYPES.GET_CONTACTS_SUCCESS,
    payload: contacts,
  };
};

export const getContactsError = error => {
  return {
    type: ACTION_TYPES.GET_CONTACTS_ERROR,
    payload: error,
  };
};
