const ImagePlaceholder = ({ height = 170 }) => (
  <div className="hero-img" style={{ height }}>
    <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
      <rect x="4" y="8" width="56" height="38" rx="3" />
      <circle cx="18" cy="22" r="7" fill="white" opacity="0.6" />
      <polygon points="4,46 24,26 36,36 46,24 60,46" fill="white" opacity="0.4" />
    </svg>
  </div>
);

export default function NewsFeed({ stories, loading, error, onRetry, onSelect, isBookmarked, onBookmark, onRefresh }) {
  if (loading) return (
    <div className="loading-wrap">
      <div className="spinner" />
      <div style={{ fontSize: 14, color: "var(--text2)", fontFamily: "'Libre Baskerville', serif", fontStyle: "italic" }}>Gathering Kerala's latest stories…</div>
      <div className="loading-sub">Powered by AI · Updated live</div>
    </div>
  );

  if (error) return (
    <div className="error-wrap">
      <p>{error}</p>
      <button className="btn-retry" onClick={onRetry}>Try Again</button>
    </div>
  );

  if (!stories.length) return (
    <div className="error-wrap">
      <p style={{ fontStyle: "italic" }}>No stories found. Try a different category.</p>
    </div>
  );

  const [s0, s1, s2, s3, s4, s5, s6, ...rest] = stories;

  return (
    <div className="feed">
      {/* Hero grid */}
      <div className="hero-grid">
        <div className="hero-main" onClick={() => onSelect(s0)}>
          {s0?.image ? (
            <img src={s0.image} className="hero-img" alt={s0.headline} style={{ height: 170, objectFit: 'cover', width: '100%', borderRadius: 8, marginBottom: 12 }} />
          ) : (
            <ImagePlaceholder height={170} />
          )}
          <div className="story-tag">{s0?.tag || s0?.category}</div>
          <div className="hero-headline">{s0?.headline}</div>
          <div className="hero-sub">{s0?.subheadline}</div>
          <div className="story-meta">
            <span>By {s0?.author}</span>
            {s0?.location && <span className="location-tag">📍 {s0.location}</span>}
            <span>{s0?.timeAgo}</span>
            <span
              style={{ marginLeft: "auto", cursor: "pointer", fontSize: 16 }}
              onClick={(e) => { e.stopPropagation(); onBookmark(s0); }}
              title={isBookmarked(s0?.id) ? "Remove bookmark" : "Bookmark"}
            >
              {isBookmarked(s0?.id) ? "🔖" : "🏷️"}
            </span>
          </div>
        </div>
        <div className="side-stack">
          {[s1, s2, s3].filter(Boolean).map((s) => (
            <div key={s.id} className="side-card" onClick={() => onSelect(s)}>
              <div className="story-tag" style={{ color: "var(--accent)" }}>{s.tag || s.category}</div>
              <div className="side-headline">{s.headline}</div>
              <div className="side-sub">{s.subheadline}</div>
              <div className="side-meta">{s.location && `📍 ${s.location} · `}{s.timeAgo}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mid grid */}
      <div className="section-label">More Top Stories</div>
      <div className="mid-grid">
        {[s4, s5, s6].filter(Boolean).map((s) => (
          <div key={s.id} className="mid-card" onClick={() => onSelect(s)}>
            <div className="story-tag blue">{s.tag || s.category}</div>
            <div className="mid-headline">{s.headline}</div>
            <div className="mid-body">{s.subheadline}</div>
            <div className="mid-meta">By {s.author} · {s.location && `${s.location} · `}{s.timeAgo}</div>
          </div>
        ))}
      </div>

      {/* Opinion strip */}
      <div className="section-label">Opinion &amp; Analysis</div>
      <div className="opinion-strip">
        {stories.slice(0, 4).map((s) => (
          <div key={s.id} className="opinion-card" onClick={() => onSelect(s)}>
            <div className="opinion-label">Opinion</div>
            <div className="opinion-author">{s.author}</div>
            <div className="opinion-title">{s.headline}</div>
          </div>
        ))}
      </div>

      <div className="feed-footer">
        <button className="btn-refresh" onClick={onRefresh}>
          ↻ Refresh Stories
        </button>
      </div>
    </div>
  );
}
