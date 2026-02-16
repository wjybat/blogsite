import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import PreWithCopy from "@/components/pre-with-copy";

type CalloutProps = {
  title: string;
  children: ReactNode;
};

type FigureProps = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

type VideoProps = {
  src: string;
  title?: string;
  poster?: string;
};

export function Callout({ title, children }: CalloutProps) {
  return (
    <aside className="callout">
      <p className="callout-title">{title}</p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

export function Figure({ src, alt, caption, width = 880, height = 320 }: FigureProps) {
  return (
    <figure className="figure">
      <Image src={src} alt={alt} width={width} height={height} />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function Video({ src, title, poster }: VideoProps) {
  return (
    <figure className="video">
      <video controls preload="metadata" poster={poster}>
        <source src={src} />
      </video>
      {title ? <figcaption>{title}</figcaption> : null}
    </figure>
  );
}

export const mdxComponents = {
  Callout,
  Figure,
  Video,
  pre: (props: ComponentProps<"pre">) => <PreWithCopy {...props} />,
  a: (props: ComponentProps<"a">) => (
    <a {...props} className="link" rel={props.rel ?? "noreferrer"} />
  ),
};
