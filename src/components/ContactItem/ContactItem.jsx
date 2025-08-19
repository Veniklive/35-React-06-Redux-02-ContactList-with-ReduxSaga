import style from './ContactItem.module.sass';
import {
  deleteContactAction,
  choiceToEdit,
} from '../../store/actions/contactsActions';
import { useDispatch, useSelector } from 'react-redux';

function ContactItem ({ contact }) {
  const dispatch = useDispatch();
  const contactEditId = useSelector(state => state.contactEditId);
  const onContactDelete = event => {
    event.stopPropagation();
    dispatch(deleteContactAction(contact.id));
  };

  return (
    <li
      onDoubleClick={() => dispatch(choiceToEdit(contact.id))}
      className={
        style.containerContactItem +
        ' ' +
        (contactEditId == contact.id ? style.edit : '')
      }
    >
      <p>
        {contact.firstName} {contact.lastName}
      </p>
      <button onClick={onContactDelete}>X</button>
    </li>
  );
}

export default ContactItem;
