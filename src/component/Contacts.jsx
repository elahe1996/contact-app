import { useState, useContext } from "react";
import ContactsList from "./ContactsList";

import inputs from "../constants/inputs";
import { v4 } from "uuid";
import styles from "./Contacts.module.css";
import SearchInput from "./SearchInput";
import ConfirmModal from "./ConfirmModal";
import { ContactsContext } from "../context/ContactsContext";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phoneRegex = /^\d{10,15}$/;

function Contacts() {
 
  const [alert, setAlert] = useState("");
  const [editingId, setEditingId] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: "",
    message: "",
    onConfirm: "",
  });
const {
  contacts,
  selectedIds,
  setSelectedIds,
  addContact,
  editContact,
  deleteSelected
} = useContext(ContactsContext);
  
  const [contact, setContact] = useState({
    id: "",
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const changeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setContact((contact) => ({ ...contact, [name]: value }));
  };
  
  const addHandler = () => {
  const { name, lastName, email, phone } = contact;

  if (!name || !lastName || !email || !phone) {
    setAlert("Please enter valid data!");
    return;
  }

  if (!emailRegex.test(email)) {
    setAlert("Invalid email format!");
    return;
  }

  if (!phoneRegex.test(phone)) {
    setAlert("Invalid phone number!");
    return;
  }

  setModalConfig({
    title: editingId ? "Edit Contact" : "Add Contact",
    message: editingId
      ? "Save changes to this contact?"
      : "Add this contact to list?",
    onConfirm: () => {
      if (editingId) {
        editContact(editingId, contact);
        setEditingId(null);
      } else {
        addContact(contact);
      }

      setContact({
        id: "",
        name: "",
        lastName: "",
        email: "",
        phone: "",
      });

      setIsModalOpen(false);
    },
  });

  setIsModalOpen(true);
};

  const filteredContacts = contacts.filter((c) => {
    const term = searchTerm.toLowerCase();
    return (
      c.name.toLowerCase().includes(term) ||
      c.lastName.toLowerCase().includes(term) ||
      c.email.toLowerCase().includes(term)
    );
  });

  const deleteHandler = (id) => {
    setModalConfig({
      title: "Delete Contact",
      message: "Are you sure you want to delete this contant?",
      onConfirm: () => {
      deleteContact(id);
        setIsModalOpen(false);
      },
    });
    setIsModalOpen(true);
  };
  const editHandler = (id) => {
    const contactToEdit = contacts.find((contact) => contact.id === id);
    setContact({ ...contactToEdit });
    setEditingId(id);
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };
  const deleteSelectedHandler = () => {
    setModalConfig({
      title: "Delete Contact",
      message: `Delete ${selectedIds.length} selected contacts?`,
      onConfirm: () => {
        
        deleteSelected();
        
        setIsModalOpen(false);
      },
    });
    setIsModalOpen(true);
  };
  return (
    <div className={styles.container}>
      <div className={styles.form}>
        {inputs.map((input, index) => (
          <input
            key={index}
            type={input.type}
            placeholder={input.placeholder}
            name={input.name}
            value={contact[input.name]}
            onChange={changeHandler}
          />
        ))}

        <button type="button" onClick={addHandler}>
          {editingId ? "Save" : "Add Contact"}
        </button>
      </div>
      <div className={styles.alert}>{alert && <p>{alert}</p>}</div>
      <SearchInput
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by name, last name, or email..."
      />
      <ContactsList
        contacts={filteredContacts}
        deleteHandler={deleteHandler}
        editHandler={editHandler}
        toggleSelect={toggleSelect}
        selectedIds={selectedIds}
        deleteSelectedHandler={deleteSelectedHandler}
      />
      <ConfirmModal
        isOpen={isModalOpen}
        title={modalConfig.title}
        message={modalConfig.message}
        onConfirm={modalConfig.onConfirm}
        onCancel={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default Contacts;
