import { useState, useEffect } from "react";
import Masthead from "./components/Masthead";
import BreakingBar from "./components/BreakingBar";
import NewsFeed from "./components/NewsFeed";
import ArticleView from "./components/ArticleView";
import SearchOverlay from "./components/SearchOverlay";
import "./App.css";

const ANTHROPIC_PROMPT = (category) => `You are a professional editor at Kerala Times, a leading English newspaper covering Kerala, India. Return ONLY valid JSON, no markdown, no backticks, no explanation.

Generate a JSON object: {
  "breaking": "one breaking Kerala news line under 15 words",
  "stories": [array of 8 stories each with:
    "id": number 1-8,
    "category": one of [Kerala, India, World, Business, Technology, Sports, Politics, Culture],
    "tag": short tag label,
    "headline": compelling headline,
    "subheadline": one sentence summary,
    "author": realistic Kerala journalist name,
    "timeAgo": e.g. "2 hours ago",
    "body": array of 3 realistic paragraphs as strings,
    "location": Kerala city or district name
  ]
}

${category !== "all" ? `Focus stories on the "${category}" category.` : "Make stories diverse in category. At least 4 stories must be specifically about Kerala — Thiruvananthapuram, Kochi, Kozhikode, Thrissur, Kannur, Wayanad, etc. Cover local politics, culture, development, floods, elections, business, cricket."} 

Make all stories realistic, specific, and relevant to Kerala readers today.`;

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [stories, setStories] = useState([]);
  const [breaking, setBreaking] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeArticle, setActiveArticle] = useState(null);
  const [bookmarks, setBookmarks] = useState(() => JSON.parse(localStorage.getItem("kt_bookmarks") || "[]"));
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    fetchNews("all");
  }, []);

  async function fetchNews(category) {
    setLoading(true);
    setError(null);
    try {
      let url = "";
      if (category === "all" || category === "India") {
        url = `/newsapi/top-headlines?country=in&apiKey=74995d13023240ecb621e03a8caa3b7a`;
      } else {
        url = `/newsapi/everything?q=${category === "Kerala" ? "Kerala" : category}&apiKey=74995d13023240ecb621e03a8caa3b7a`;
      }
      
      const res = await fetch(url);
      const data = await res.json();
      
      if (data.status !== "ok") {
        throw new Error(data.message || "Error fetching from NewsAPI");
      }

      const mappedStories = data.articles.filter(a => a.title && a.title !== "[Removed]").map((a, i) => ({
        id: a.url || String(i),
        category: category !== "all" ? category : "India",
        tag: a.source?.name || "News",
        headline: a.title,
        subheadline: a.description || "Read more about this story.",
        author: a.author || "News Desk",
        timeAgo: new Date(a.publishedAt).toLocaleString(),
        body: a.content ? a.content.split("\n").filter(p => p.trim()) : ["No detailed content available."],
        image: a.urlToImage,
        location: ""
      }));

      setStories(mappedStories.slice(0, 15));
      setBreaking(mappedStories[0]?.headline || "");
    } catch (e) {
      console.error(e);
      setError("Could not load stories. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleCategoryChange(cat) {
    setActiveCategory(cat);
    setActiveArticle(null);
    fetchNews(cat);
  }

  function toggleBookmark(story) {
    const updated = bookmarks.find((b) => b.id === story.id)
      ? bookmarks.filter((b) => b.id !== story.id)
      : [...bookmarks, story];
    setBookmarks(updated);
    localStorage.setItem("kt_bookmarks", JSON.stringify(updated));
  }

  function isBookmarked(id) {
    return bookmarks.some((b) => b.id === id);
  }

  const filteredStories =
    searchQuery.trim()
      ? stories.filter(
          (s) =>
            s.headline.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.subheadline.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : stories;

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Masthead
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        onSearchOpen={() => setSearchOpen(true)}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        bookmarkCount={bookmarks.length}
        onShowBookmarks={() => {
          setStories(bookmarks);
          setActiveCategory("bookmarks");
        }}
      />
      {breaking && <BreakingBar text={breaking} />}
      {searchOpen && (
        <SearchOverlay
          query={searchQuery}
          onChange={setSearchQuery}
          onClose={() => { setSearchOpen(false); setSearchQuery(""); }}
          results={filteredStories}
          onSelect={(s) => { setActiveArticle(s); setSearchOpen(false); setSearchQuery(""); }}
        />
      )}
      {activeArticle ? (
        <ArticleView
          story={activeArticle}
          onBack={() => setActiveArticle(null)}
          bookmarked={isBookmarked(activeArticle.id)}
          onBookmark={() => toggleBookmark(activeArticle)}
          onShare={() => navigator.share ? navigator.share({ title: activeArticle.headline, text: activeArticle.subheadline }) : alert("Copy link: kerala-times.app")}
        />
      ) : (
        <NewsFeed
          stories={filteredStories}
          loading={loading}
          error={error}
          onRetry={() => fetchNews(activeCategory)}
          onSelect={setActiveArticle}
          isBookmarked={isBookmarked}
          onBookmark={toggleBookmark}
          onRefresh={() => fetchNews(activeCategory)}
        />
      )}
    </div>
  );
}
