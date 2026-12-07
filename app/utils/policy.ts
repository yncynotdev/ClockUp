export interface PolicySection {
  id: string;
  number: string;
  title: string;
  body: string;
}

export interface ParsedPolicy {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: PolicySection[];
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Parses a structured policy markdown file into hero metadata, preamble, and numbered sections.
 */
export function parsePolicyMarkdown(raw: string): ParsedPolicy {
  const normalized = raw.replace(/\r\n/g, "\n").trim();

  const titleMatch = normalized.match(/^#\s+(.+)$/m);
  const title = titleMatch?.[1]?.trim() ?? "Policy";

  const dateMatch = normalized.match(/^\*\*Effective Date:\*\*\s*(.+)$/m);
  const effectiveDate = dateMatch?.[1]?.trim() ?? "";

  const firstSectionIndex = normalized.search(/^##\s+/m);
  const preambleEnd = firstSectionIndex === -1 ? normalized.length : firstSectionIndex;

  const intro = normalized
    .slice(0, preambleEnd)
    .replace(/^#\s+.+\n*/m, "")
    .replace(/^\*\*Effective Date:\*\*\s*.+\n*/m, "")
    .replace(/\n---\s*$/, "")
    .trim();

  const sections: PolicySection[] = [];
  if (firstSectionIndex !== -1) {
    const bodyPart = normalized.slice(firstSectionIndex);
    const matches = [...bodyPart.matchAll(/^##\s+(?:(\d+)\.\s*)?(.+)$/gm)];

    for (let i = 0; i < matches.length; i++) {
      const current = matches[i]!;
      const next = matches[i + 1];
      const rawNum = current[1] ?? String(i + 1);
      const headingNum = rawNum.padStart(2, "0");
      const headingTitle = current[2]?.trim() ?? "";
      const start = (current.index ?? 0) + current[0].length;
      const end = next?.index ?? bodyPart.length;

      sections.push({
        id: slugify(`${rawNum} ${headingTitle}`),
        number: headingNum,
        title: headingTitle,
        body: bodyPart.slice(start, end).trim(),
      });
    }
  }

  return { title, effectiveDate, intro, sections };
}
