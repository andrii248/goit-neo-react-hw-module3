import { IoPerson } from "react-icons/io5";
import css from "./Contact.module.css";
import { FaPhone } from "react-icons/fa";

export default function Contact({
  contact: { name, number, id },
  handleDelete,
}) {
  const handleDeleteContact = (id) => {
    handleDelete(id);
  };

  return (
    <div className={css.contactWrapper}>
      <div className={css.contactInfo}>
        <div className={css.infoWrapper}>
          <IoPerson />
          <p className={css.contactName}>{name}</p>
        </div>
        <div className={css.infoWrapper}>
          <FaPhone />
          <p className={css.contactNumber}>{number}</p>
        </div>
      </div>
      <button
        type="button"
        className={css.deleteContactBtn}
        onClick={() => handleDeleteContact(id)}
      >
        Delete
      </button>
    </div>
  );
}
