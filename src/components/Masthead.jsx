const CATEGORIES = ["all", "Kerala", "India", "World", "Business", "Technology", "Sports", "Politics", "Culture"];

export default function Masthead({ darkMode, onToggleDark, onSearchOpen, activeCategory, onCategoryChange, bookmarkCount, onShowBookmarks }) {
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  return (
    <header className="masthead">
      <div className="masthead-top">
        <div className="masthead-left">
          <span className="masthead-edition">Est. 2025 · Kerala's Trusted Voice</span>
          <div className="masthead-name">Kerala Times</div>
          <span className="masthead-tagline">Serving the People of God's Own Country</span>
        </div>
        <div>
          <div style={{ fontSize: 10, color: "var(--text3)", textAlign: "right", marginBottom: 6, lineHeight: 1.4 }}>
            {today}<br />
            <span style={{ color: "var(--gold)", fontStyle: "italic" }}>Kerala · India · World</span>
          </div>
          <div className="masthead-actions">
            <button className="icon-btn" onClick={onSearchOpen} title="Search">
              🔍 Search
            </button>
            <button className="icon-btn" onClick={onShowBookmarks} title="Bookmarks">
              🔖 {bookmarkCount > 0 && <span className="badge">{bookmarkCount}</span>}
            </button>
            <button className="icon-btn" onClick={onToggleDark} title="Toggle dark mode">
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </div>
      </div>
      <nav className="nav-bar">
        {CATEGORIES.map((cat) => (
          <div
            key={cat}
            className={`nav-item ${activeCategory === cat ? "active" : ""}`}
            onClick={() => onCategoryChange(cat)}
          >
            {cat === "all" ? "All News" : cat}
          </div>
        ))}
        <div
          className={`nav-item ${activeCategory === "bookmarks" ? "active" : ""}`}
          onClick={onShowBookmarks}
        >
          Saved
        </div>
      </nav>
    </header>
  );
}
