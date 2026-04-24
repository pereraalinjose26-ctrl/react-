export default function SearchOverlay({ query, onChange, onClose, results, onSelect }) {
  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-box" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-wrap">
          <span style={{ fontSize: 16, color: "var(--text3)" }}>🔍</span>
          <input
            className="search-input"
            autoFocus
            placeholder="Search Kerala Times…"
            value={query}
            onChange={(e) => onChange(e.target.value)}
          />
          <button className="search-close" onClick={onClose}>×</button>
        </div>
        {query.trim() === "" ? (
          <div className="search-empty">Start typing to search stories</div>
        ) : results.length === 0 ? (
          <div className="search-empty">No stories found for "{query}"</div>
        ) : (
          results.map((s) => (
            <div key={s.id} className="search-result" onClick={() => onSelect(s)}>
              <div className="search-result-tag">{s.tag || s.category} {s.location && `· ${s.location}`}</div>
              <div className="search-result-title">{s.headline}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
