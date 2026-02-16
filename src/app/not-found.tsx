import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function NotFound() {
  return (
    <main>
      <div className="shell">
        <SiteHeader />
        <section className="hero">
          <div className="hero-card">
            <h1 className="hero-title">Page not found</h1>
            <p className="hero-subtitle">
              The note you are looking for is not available yet.
            </p>
            <Link href="/" className="link">
              Return home
            </Link>
          </div>
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
