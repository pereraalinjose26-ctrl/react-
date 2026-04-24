export default function BreakingBar({ text }) {
  if (!text) return null;
  return (
    <div className="breaking-bar">
      <div className="breaking-label">BREAKING</div>
      <div className="breaking-text">{text}</div>
    </div>
  );
}
