export default function Controls({
  filter, onFilterChange,
  query, onQueryChange,
  sort, onSortToggle
}) {
  return (
    <div>
      <button onClick={() => onFilterChange("all")}>All</button>
      <button onClick={() => onFilterChange("pass")}>Pass</button>
      <button onClick={() => onFilterChange("fail")}>Fail</button>

      <input
        placeholder="Search by name"
        value={query}
        onChange={e => onQueryChange(e.target.value)}
      />

      <button onClick={onSortToggle}>
        Sort: {sort === "desc" ? "High → Low" : "Low → High"}
      </button>
    </div>
  );
}
