import css from "./SearchBox.module.css";

export default function Searchbox({ value, onChange }) {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className={css.searchBox}>
      <p className={css.searchTitle}>Find contact by name</p>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        className={css.searchText}
      />
    </div>
  );
}
