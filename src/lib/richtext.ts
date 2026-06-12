type LexicalNode = {
  type?: string;
  text?: string;
  tag?: string;
  children?: LexicalNode[];
};

export type LexicalContent = {
  root?: {
    children?: LexicalNode[];
  };
};

export type RichTextBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 1 | 2 | 3; text: string };

export function lexicalToParagraphs(content: LexicalContent | null | undefined): string[] {
  if (!content?.root?.children?.length) return [];

  return content.root.children
    .filter((node) => node.type === "paragraph")
    .map((node) =>
      (node.children ?? [])
        .filter((child) => child.type === "text" && child.text)
        .map((child) => child.text!)
        .join(""),
    )
    .filter(Boolean);
}

export function lexicalToBlocks(content: LexicalContent | null | undefined): RichTextBlock[] {
  if (!content?.root?.children?.length) return [];

  return content.root.children
    .map((node) => {
      if (node.type === "paragraph") {
        const text = (node.children ?? [])
          .filter((child) => child.type === "text")
          .map((child) => child.text ?? "")
          .join("");
        return text ? ({ type: "paragraph" as const, text }) : null;
      }
      if (node.type === "heading") {
        const text = (node.children ?? [])
          .map((child) => child.text ?? "")
          .join("");
        const level = (node.tag === "h3" ? 3 : node.tag === "h2" ? 2 : 1) as 1 | 2 | 3;
        return text ? ({ type: "heading" as const, level, text }) : null;
      }
      return null;
    })
    .filter((block): block is RichTextBlock => block !== null);
}
