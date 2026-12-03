import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="brand">
        owntone
      </Link>
      <nav aria-label="Main">
        <Link to="/" activeOptions={{ exact: true }}>
          Home
        </Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}
