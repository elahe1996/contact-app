import { createContext, useState } from "react";
import { v4 } from "uuid";

export const ContactsContext = createContext();

export const ContactsProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  
  const addContact = (contact) => {
    setContacts((prev) => [...prev, { ...contact, id: v4() }]);
  };

 
  const editContact = (id, updatedContact) => {
    setContacts((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, ...updatedContact } : c
      )
    );
  };

  
  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };
  const deleteSelected = () => {
    setContacts((prev) =>
      prev.filter((c) => !selectedIds.includes(c.id))
    );
    setSelectedIds([]);
  };

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        setContacts,
        selectedIds,
        setSelectedIds,
        addContact,
        editContact,
        deleteContact,
        deleteSelected,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
};