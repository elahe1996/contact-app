import { useState } from "react";
import ContactsList from "./ContactsList";

import inputs from "../constants/inputs";
import { v4 } from "uuid";
import styles from "./Contacts.module.css";
import SearchInput from "./SearchInput";
import ConfirmModal from "./ConfirmModal";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [alert, setAlert] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: "",
    message: "",
    onConfirm: "",
  });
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
    if (
      !contact.name ||
      !contact.lastName ||
      !contact.email ||
      !contact.phone
    ) {
      setAlert("Please enter valid data!");
      return;
    }
    setAlert("");
    const addHandler = () => {
      if (
        !contact.name ||
        !contact.lastName ||
        !contact.email ||
        !contact.phone
      ) {
        setAlert("Please enter valid data!");
        return;
      }

      setModalConfig({
        title: editingId ? "Edit Contact" : "Add Contact",
        message: editingId
          ? "Save changes to this contact?"
          : "Add this contact to list?",
        onConfirm: () => {
          if (editingId) {
            setContacts((contacts) =>
              contacts.map((c) =>
                c.id === editingId ? { ...c, ...contact } : c,
              ),
            );
            setEditingId(null);
          } else {
            setContacts((contacts) => [...contacts, { ...contact, id: v4() }]);
          }

          setContact({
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

    if (editingId) {
      setContacts((contacts) =>
        contacts.map((c) => (c.id === editingId ? { ...c, ...contact } : c)),
      );
      setContact({
        name: "",
        lastName: "",
        email: "",
        phone: "",
      });

      setEditingId(null);
    } else {
      const newContact = { ...contact, id: v4() };
      setContacts((contacts) => [...contacts, newContact]);
      setContact({
        name: "",
        lastName: "",
        email: "",
        phone: "",
      });
    }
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
      messsage: "Are you sure you want to delete this contant?",
      onConfirm: () => {
        setContacts((contacts) =>
          contacts.filter((contact) => contact.id !== id),
        );
        setIsModalOpen(false);
      },
    });
    setIsModalOpen(true);
    // const newContacts = contacts.filter((contact) => contact.id !== id);
    // setContacts(newContacts);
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
        setContacts((contact) =>
          contacts.filter((c) => !selectedIds.includes(c.id)),
        );
        setSelectedIds([]);
        setIsModalOpen(false);
      },
    });
    setIsModalOpen(true);
    // setContacts((contacts) =>
    //   contacts.filter((c) => !selectedIds.includes(c.id)),
    // );
    // setSelectedIds([]);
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
