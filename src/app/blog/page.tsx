import Link from "next/link";
import { getPublicNotes } from "@/lib/content";

export const dynamic = "force-static";

export default async function BlogIndex() {
  const notes = await getPublicNotes();

  return (
    <main>
      <div className="shell note-page">
        <h1 className="note-page-title">笔记</h1>
        <section className="note-list" aria-label="笔记列表">
          {notes.map((note) => (
            <Link key={note.slug} href={`/blog/${note.slug}`} className="note-row">
              {note.title}
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
