import Image from "next/image";
import type { ReactNode } from "react";
import { img } from "@/lib/image";
import { safeInsightUrl } from "@/lib/insights";
import type { Insight } from "@/lib/types";

const heading = /^(#{2,4})[ \t]+(.+)$/;
const listItem = /^[ \t]*(?:([-+*])|(\d{1,6})\.)[ \t]+(.+)$/;
const codeFence = /^ {0,3}```[a-z0-9_+.-]*[ \t]*$/i;
const closingFence = /^ {0,3}```[ \t]*$/;
const imageLine = /^!\[([^\]]*)\]\(([^()\s]+)\)$/;

function inline(text: string): ReactNode[] {
  const pieces: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(/`([^`\r\n]+)`|\[([^[\]\r\n]+)\]\(([^()\s]+)\)/g)) {
    pieces.push(text.slice(cursor, match.index));
    if (match[1] !== undefined) {
      pieces.push(<code key={match.index}>{match[1]}</code>);
    } else {
      const href = safeInsightUrl(match[3], true);
      pieces.push(href ? <a key={match.index} href={href}>{match[2]}</a> : match[0]);
    }
    cursor = match.index + match[0].length;
  }
  pieces.push(text.slice(cursor));
  return pieces;
}

export function InsightImage({ src, alt, cover = false }: { src: string; alt: string; cover?: boolean }) {
  const url = safeInsightUrl(src);
  if (!url) return null;

  return (
    <Image
      unoptimized
      className="insight-image"
      src={img(url, cover ? 1200 : 900)}
      alt={alt}
      width={1200}
      height={675}
      loading={cover ? "eager" : "lazy"}
      referrerPolicy="no-referrer"
    />
  );
}

export default function InsightBody({ body, format }: Pick<Insight, "body" | "format">) {
  if (format !== "markdown") {
    return (
      <div className="insight-body insight-body--plain">
        {body.split(/\r?\n(?:[ \t]*\r?\n)+/).filter(part => part.trim()).map((part, index) => <p key={index}>{part}</p>)}
      </div>
    );
  }

  const lines = body.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  function flushParagraph() {
    if (!paragraph.length) return;
    blocks.push(<p key={blocks.length}>{inline(paragraph.join(" "))}</p>);
    paragraph = [];
  }

  for (let index = 0; index < lines.length;) {
    const line = lines[index++];
    const text = line.trim();
    const title = heading.exec(text);
    const firstItem = listItem.exec(line);
    const image = imageLine.exec(text);

    if (!text) {
      flushParagraph();
    } else if (codeFence.test(line)) {
      flushParagraph();
      const code: string[] = [];
      while (index < lines.length && !closingFence.test(lines[index])) code.push(lines[index++]);
      if (index < lines.length) index++;
      blocks.push(<pre key={blocks.length} tabIndex={0}><code>{code.join("\n")}</code></pre>);
    } else if (title) {
      flushParagraph();
      const Heading = title[1].length === 2 ? "h2" : title[1].length === 3 ? "h3" : "h4";
      blocks.push(<Heading key={blocks.length}>{inline(title[2])}</Heading>);
    } else if (firstItem) {
      flushParagraph();
      const ordered = firstItem[2] !== undefined;
      const items = [firstItem[3]];
      for (; index < lines.length; index++) {
        const next = listItem.exec(lines[index]);
        if (!next || (next[2] !== undefined) !== ordered) break;
        items.push(next[3]);
      }
      const children = items.map((item, number) => <li key={number}>{inline(item)}</li>);
      blocks.push(ordered
        ? <ol key={blocks.length} start={Number(firstItem[2])}>{children}</ol>
        : <ul key={blocks.length}>{children}</ul>);
    } else if (image && safeInsightUrl(image[2])) {
      flushParagraph();
      blocks.push(<InsightImage key={blocks.length} src={image[2]} alt={image[1]} />);
    } else {
      paragraph.push(text);
    }
  }
  flushParagraph();

  return <div className="insight-body">{blocks}</div>;
}
