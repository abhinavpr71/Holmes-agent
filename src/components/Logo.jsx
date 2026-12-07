export default function Logo({ onClick }) {
  return (
    <a
      className="logo"
      href="#top"
      aria-label="HOLMES, back to top"
      onClick={onClick}
    >
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="10" cy="10" r="6" />
        <path d="M14.5 14.5 21 21" strokeLinecap="round" strokeWidth="2" />
        <path d="M7 8.5c1.5-1.8 4.5-1.8 6 0" strokeWidth="1" />
      </svg>
      <span>HOLMES</span>
    </a>
  );
}
