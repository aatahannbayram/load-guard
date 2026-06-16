type LexicalText = {
  type: "text";
  text: string;
  detail: number;
  format: number;
  mode: "normal";
  style: string;
  version: 1;
};

/** Build Payload Lexical richText from plain paragraphs (seed + locale overlay). */
export function richText(...paragraphs: string[]) {
  return {
    root: {
      type: "root" as const,
      direction: "ltr" as const,
      format: "" as const,
      indent: 0,
      version: 1 as const,
      children: paragraphs.map((text) => ({
        type: "paragraph" as const,
        direction: "ltr" as const,
        format: "" as const,
        indent: 0,
        version: 1 as const,
        children: [
          {
            type: "text",
            text,
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            version: 1,
          } satisfies LexicalText,
        ],
      })),
    },
  };
}
