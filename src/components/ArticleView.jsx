export default function ArticleView({ story, onBack, bookmarked, onBookmark, onShare }) {
  if (!story) return null;
  return (
    <div className="article-view">
      <div className="article-nav">
        <button className="btn-back" onClick={onBack}>← Back to Headlines</button>
        <div className="article-actions">
          <button className="icon-btn" onClick={onBookmark} title={bookmarked ? "Remove bookmark" : "Bookmark"}>
            {bookmarked ? "🔖 Saved" : "🏷️ Save"}
          </button>
          <button className="icon-btn" onClick={onShare} title="Share">
            📤 Share
          </button>
        </div>
      </div>

      <div className="article-tag">{story.tag || story.category}</div>
      <h1 className="article-headline">{story.headline}</h1>
      <p className="article-sub">{story.subheadline}</p>

      <div className="article-meta">
        <span>By <strong>{story.author}</strong></span>
        {story.location && <span>📍 {story.location}</span>}
        <span>{story.timeAgo}</span>
        <span style={{ marginLeft: "auto", background: "var(--bg2)", padding: "2px 10px", borderRadius: 3, fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text3)" }}>{story.category}</span>
      </div>

      <div className="article-img">
        {story.image ? (
          <img src={story.image} alt={story.headline} style={{ width: '100%', borderRadius: 8, marginTop: 16, marginBottom: 16 }} />
        ) : (
          <svg width="72" height="72" viewBox="0 0 72 72" fill="currentColor">
            <rect x="4" y="8" width="64" height="44" rx="3" />
            <circle cx="20" cy="25" r="8" fill="white" opacity="0.6" />
            <polygon points="4,52 28,28 42,40 54,26 68,52" fill="white" opacity="0.4" />
          </svg>
        )}
      </div>

      <div className="article-body">
        {(story.body || [story.subheadline]).map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <hr className="article-divider" />
      <div className="related-label">Continue Reading</div>
      <button className="btn-refresh" onClick={onBack} style={{ marginTop: 8 }}>← All Headlines</button>
    </div>
  );
}
