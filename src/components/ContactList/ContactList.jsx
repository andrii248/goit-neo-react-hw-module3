import Contact from "../Contact/Contact";
import css from "./ContactList.module.css";

export default function ContactList({ contactList, handleDelete }) {
  return (
    <ul className={css.contactList}>
      {contactList.map((contact) => (
        <li key={contact.id} className={css.contactItem}>
          <Contact contact={contact} handleDelete={handleDelete} />
        </li>
      ))}
    </ul>
  );
}
