function SearchBar({ value, onChange }) {
  return (
    <input type="search" className="form-control" placeholder="Search..."
      value={value} onChange={(e) => onChange(e.target.value)} />
  );
}

export default SearchBar;