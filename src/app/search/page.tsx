import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SearchPanel from "@/components/llm/search-panel";
import GlobalQa from "@/components/llm/global-qa";

export default function SearchPage() {
  return (
    <main>
      <div className="shell">
        <SiteHeader />
        <section>
          <h1 className="section-title">LLM Lab</h1>
          <p className="hero-subtitle">
            Summaries, semantic search, and freeform Q&A powered by your remote
            model.
          </p>
        </section>
        <section className="hero" style={{ paddingTop: "1.5rem" }}>
          <SearchPanel />
          <GlobalQa />
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
