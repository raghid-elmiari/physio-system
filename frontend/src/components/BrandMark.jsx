// The PhysioCoach mark: a person mid-exercise, arm raised, inside a rounded tile.
// Drawn with currentColor on a --primary tile so it follows the light and dark themes.
export default function BrandMark({ size = 30 }) {
  return (
    <span className="brand-mark" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="13" cy="7.5" r="2.6" fill="currentColor" stroke="none" />
        <path d="M13 12v8.5M13 20.5l-3.5 6.5M13 20.5l3.5 6.5M13 13.5l-4.5 4M13 13.5 24 9" />
      </svg>
    </span>
  );
}
