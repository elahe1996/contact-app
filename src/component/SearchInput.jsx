import styles from "./SearchInput.module.css";

function SearchInput({ value, onChange, placeholder = "search..." }) {
  return (
    <input
      type="text"
      className={styles.input}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
    />
  );
}

export default SearchInput;
 