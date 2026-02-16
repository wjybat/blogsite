import Link from "next/link";
import type { NoteListItem } from "@/lib/content";

type PostCardProps = {
  note: NoteListItem;
};

export default function PostCard({ note }: PostCardProps) {
  return (
    <article className="card">
      <div className="badge">{note.tags[0] ?? "note"}</div>
      <h3>
        <Link href={`/blog/${note.slug}`} className="link">
          {note.title}
        </Link>
      </h3>
      <p>{note.summary}</p>
      <p className="hint">{new Date(note.date).toLocaleDateString()}</p>
    </article>
  );
}
