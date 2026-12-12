import { Link } from "react-router-dom";
import logo from "../assets/logo/holmes-logo.png";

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
        <a className="hnav__brand" href="#hero" aria-label="Holmes home">
          <img src={logo} alt="" width="66" height="46" />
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
        <Link className="hnav__pill" to="/app">
          Open Holmes
        </Link>
      </div>
    </nav>
  );
}
