import ContactItem from '../ContactItem/ContactItem';
import style from './ContactList.module.sass';
import { getContactsAction } from '../../store/actions/contactsActions';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';

function ContactList () {
  const dispatch = useDispatch();
  const contacts = useSelector(state => state.contactsList.contacts);

  useEffect(() => {
    dispatch(getContactsAction());
  }, [dispatch]);
  return (
    <>
      <ul className={style.containerContacts}>
        {contacts.map(contact => {
          return <ContactItem key={contact.id} contact={contact} />;
        })}
      </ul>
    </>
  );
}

export default ContactList;
