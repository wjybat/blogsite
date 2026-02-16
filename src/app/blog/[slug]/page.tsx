import { notFound } from "next/navigation";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import SummaryPanel from "@/components/llm/summary-panel";
import ArticleQa from "@/components/llm/article-qa";
import { getNoteBySlug, getNoteSlugs } from "@/lib/content";

export const dynamic = "force-static";

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getNoteSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const { content, frontmatter } = await getNoteBySlug(slug);

  if (frontmatter.visibility !== "public") {
    notFound();
  }

  return (
    <main>
      <div className="shell">
        <SiteHeader />
        <article className="article">
          <h1 className="hero-title">{frontmatter.title}</h1>
          <div className="article-meta">
            <span>{new Date(frontmatter.date).toLocaleDateString()}</span>
            <span>{frontmatter.tags.join(" · ")}</span>
          </div>
          <div className="article-prose">{content}</div>
        </article>
        <section className="hero" style={{ paddingTop: "2rem" }}>
          <SummaryPanel slug={slug} />
          <ArticleQa slug={slug} />
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
