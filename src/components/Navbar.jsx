const LINKS = [
  { label: "Product", href: "#product", active: true },
  { label: "How it works", href: "#hero" },
  { label: "Technology", href: "#hero" },
  { label: "Docs", href: "#hero" },
];

export default function Navbar() {
  return (
    <nav className="hnav" aria-label="Primary">
      <div className="hnav__left">
        <a className="hnav__brand" href="#hero">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="6.5" />
            <path d="m15 15 6 6" strokeLinecap="round" strokeWidth="2.6" />
          </svg>
          <span>Holmes</span>
        </a>
        <span className="hnav__divider" aria-hidden="true" />
        <span className="hnav__tag">Bittensor investigation agent</span>
      </div>

      <div className="hnav__links">
        {LINKS.map((link) => (
          <a
            key={link.label}
            className={`hnav__link${link.active ? " hnav__link--active" : ""}`}
            href={link.href}
            aria-current={link.active ? "page" : undefined}
          >
            {link.label}
          </a>
        ))}
        <a className="hnav__pill" href="#hero">
          Open Holmes
        </a>
      </div>
    </nav>
  );
}
