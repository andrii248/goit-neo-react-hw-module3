import { useLayoutEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import ContactList from "./components/ContactList/ContactList";
import Searchbox from "./components/SearchBox/SearchBox";
import ContactForm from "./components/ContactForm/ContactForm";
import { useEffect } from "react";

const initialContacts = [
  { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
  { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
  { id: "id-3", name: "Eden Clements", number: "645-17-79" },
  { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
];

function App() {
  const [text, setText] = useState("");
  const [contacts, setContacts] = useState(() => {
    const localContacts = JSON.parse(localStorage.getItem("contacts"));
    return localContacts ? localContacts : initialContacts;
  });

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(text.toLowerCase())
  );

  const handleSubmit = (newContact) => {
    const isDuplicate = contacts.some(
      (contact) => contact.name.toLowerCase() === newContact.name.toLowerCase()
    );

    if (isDuplicate) {
      alert(`${newContact.name} is already in contacts`);
      return;
    }

    setContacts((prev) => {
      return [...prev, newContact];
    });
  };

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };

  return (
    <div className="container">
      <h1 className="phonebookTitle">Phonebook</h1>
      <ContactForm handleFormSubmit={handleSubmit} />
      <Searchbox value={text} onChange={setText} />
      <ContactList contactList={filteredContacts} handleDelete={handleDelete} />
    </div>
  );
}

export default App;
