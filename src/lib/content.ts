import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import { mdxComponents } from "@/components/mdx";

export type NoteVisibility = "public" | "unlisted" | "private";

export type NoteFrontmatter = {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  visibility: NoteVisibility;
  allowlist?: string[];
  denylist?: string[];
};

export type NoteListItem = NoteFrontmatter & {
  slug: string;
};

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

const prettyCodeOptions = {
  theme: {
    light: "github-light",
    dark: "github-dark",
  },
  keepBackground: false,
};

export async function getNoteSlugs() {
  const entries = await fs.readdir(NOTES_DIR);
  return entries
    .filter((entry) => entry.endsWith(".mdx"))
    .map((entry) => entry.replace(/\.mdx$/, ""));
}

export async function getAllNotes() {
  const slugs = await getNoteSlugs();
  const notes = await Promise.all(
    slugs.map(async (slug) => {
      const filePath = path.join(NOTES_DIR, `${slug}.mdx`);
      const source = await fs.readFile(filePath, "utf8");
      const { data } = matter(source);
      return { slug, ...(data as NoteFrontmatter) };
    })
  );

  return notes.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPublicNotes() {
  const notes = await getAllNotes();
  return notes.filter((note) => note.visibility === "public");
}

export async function getNoteSource(slug: string) {
  const filePath = path.join(NOTES_DIR, `${slug}.mdx`);
  return fs.readFile(filePath, "utf8");
}

export async function getNoteBySlug(slug: string) {
  const source = await getNoteSource(slug);

  const { content, frontmatter } = await compileMDX<NoteFrontmatter>({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMath],
        rehypePlugins: [[rehypePrettyCode, prettyCodeOptions], rehypeKatex],
      },
    },
    components: mdxComponents,
  });

  return { content, frontmatter };
}
