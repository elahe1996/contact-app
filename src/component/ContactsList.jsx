import ContactItem from "./ContactItem";
import styles from "./ContactList.module.css";

function ContactsList({
  contacts,
  deleteHandler,
  editHandler,
  toggleSelect,
  selectedIds,
  deleteSelectedHandler,
}) {
  console.log(contacts);
  return (
    <div className={styles.container}>
      <h3>Contacts List</h3>
      {selectedIds.length > 0 && (
        <button
          style={{
            padding: "10px",
            marginTop: "10px",
            border: "none",
            borderRadius: "8px",
            color: "red",
            cursor: "pointer",
          }}
          onClick={deleteSelectedHandler}
        >
          Delete ({selectedIds.length})
        </button>
      )}

      {contacts.length ? (
        <ul className={styles.contacts}>
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              data={contact}
              deleteHandler={deleteHandler}
              editHandler={editHandler}
              toggleSelect={toggleSelect}
              selectedIds={selectedIds}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.message}>No Contacts Yet!</p>
      )}
    </div>
  );
}

export default ContactsList;
