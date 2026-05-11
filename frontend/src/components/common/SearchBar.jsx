export function SearchBar({ placeholder, value, onChange }) {
  return (
    <input
      className="search-input"
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

