import styles from "./ContactItem.module.css";

function ContactItem({ data, deleteHandler, editHandler,toggleSelect,selectedIds }) {
  if (!data) {
    return null;
  }
  const { id, lastName, name, email, phone } = data;
  return (
    <li className={styles.item}>
      <input style={{marginRight:"5px"}} type="checkbox" checked={selectedIds.includes(id)} onChange={() => toggleSelect(id)} />
      <p>
        {name} {lastName}
      </p>
      <p>
        <span>📬</span> {email}
      </p>
      <p>
        <span>📞</span> {phone}
      </p>
      <button onClick={() => deleteHandler(id)}>🗑️</button>
      <button onClick={() => editHandler(id)}>✏️</button>
    </li>
  );
}

export default ContactItem;
