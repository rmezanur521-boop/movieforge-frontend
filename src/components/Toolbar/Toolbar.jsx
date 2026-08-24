const LOCALES = [
  { code: "en-US", label: "English (US)" },
  { code: "bn-BD", label: "Bangla" }
];

function generateRandomSeed() {
  return Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
}

export default function Toolbar({
  seed,
  locale,
  avgLikes,
  avgReviews,
  onSeedChange,
  onLocaleChange,
  onAvgLikesChange,
  onAvgReviewsChange
}) {
  return (
    <div className="toolbar">
      <select value={locale} onChange={(e) => onLocaleChange(e.target.value)}>
        {LOCALES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>

      <input
        type="number"
        value={seed}
        onChange={(e) => onSeedChange(Number(e.target.value))}
      />

      <button onClick={() => onSeedChange(generateRandomSeed())}>
        Random Seed
      </button>

      <label>
        Avg Likes
        <input
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={avgLikes}
          onChange={(e) => onAvgLikesChange(Number(e.target.value))}
        />
      </label>

      <label>
        Avg Reviews
        <input
          type="number"
          min="0"
          max="10"
          step="0.1"
          value={avgReviews}
          onChange={(e) => onAvgReviewsChange(Number(e.target.value))}
        />
      </label>
    </div>
  );
}