export function Mark({ size = 30 }) {
  return (
    <svg className="mark" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path d="M10.57 37.43A19 19 0 1 1 37.43 37.43" fill="none" stroke="var(--cu)" strokeWidth="3" strokeLinecap="round" />
      <path d="M13.5 33 21 19.5l4.6 7.2L30 17.5 36 33" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="36.2" cy="9.4" r="2.7" fill="var(--cu-l)" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="logo">
      <Mark />
      <span className="logo-t">
        <span className="logo-w">ProComfort</span>
        <span className="logo-s">HVAC &middot; Denver</span>
      </span>
    </span>
  );
}
