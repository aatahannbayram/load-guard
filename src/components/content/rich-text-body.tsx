import { cn } from "@/lib/utils";
import type { RichTextBlock } from "@/lib/richtext";

type RichTextBodyProps = {
  blocks: RichTextBlock[];
  className?: string;
};

export function RichTextBody({ blocks, className }: RichTextBodyProps) {
  if (!blocks.length) return null;

  return (
    <div className={cn("space-y-4 text-ink-700", className)}>
      {blocks.map((block, i) => {
        if (block.type === "heading") {
          const Tag = block.level === 1 ? "h2" : block.level === 2 ? "h3" : "h4";
          return (
            <Tag
              key={`${block.type}-${i}`}
              className="font-display font-medium text-ink-950"
            >
              {block.text}
            </Tag>
          );
        }
        return (
          <p key={`${block.type}-${i}`} className="leading-relaxed">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
