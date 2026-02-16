import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="header">
      <Link href="/" className="logo">
        Studio Notes
      </Link>
      <nav className="nav">
        <Link href="/blog" className="link">
          Notes
        </Link>
        <Link href="/search" className="link">
          LLM Lab
        </Link>
      </nav>
    </header>
  );
}
