import styles from "./FilterPanel.module.css";

export default function FilterPanel({
  selectedType,
  setSelectedType,
  sortOption,
  setSortOption,
  types = [],
}) {
  return (
    <div className={styles.filterPanel}>
      <select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
        className={styles.types}
      >
        <option value="">Alle typer</option>
        {types.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className={styles.sorting}
      >
        <option value="">Ingen sortering</option>
        <option value="title-asc">A → Å</option>
        <option value="title-desc">Å → A</option>
      </select>
    </div>
  );
}
