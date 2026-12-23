const filters = ["All", "Active", "Done"];

function FilterTabs({ activeFilter, onChangeFilter }) {
  return (
    <nav className="filters" aria-label="Filter tasks">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          className={`filter-button ${activeFilter === filter ? "selected" : ""}`}
          onClick={() => onChangeFilter(filter)}
          aria-pressed={activeFilter === filter}
        >
          {filter}
        </button>
      ))}
    </nav>
  );
}

export default FilterTabs;
