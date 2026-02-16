import Link from "next/link";

export const dynamic = "force-static";

export default async function Home() {
  return (
    <main>
      <div className="shell menu-root">
        <h1 className="menu-title">主菜单</h1>
        <section className="menu-grid" aria-label="二级菜单">
          <Link href="/blog" className="menu-tile">
            笔记
          </Link>
        </section>
      </div>
    </main>
  );
}
