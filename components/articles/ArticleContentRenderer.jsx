import Link from "next/link";

// Renders the small markdown subset used by articles: ## and ### headings, lists, quotes,
// tables, ``` notation blocks, ---, **bold**, *italic*, `code` and [links](/path).
// Colours are relative to the text colour, because admin previews this on a dark page.

const slug = (title) => title.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");

export function extractHeadings(content) {
  return (content || "").split("\n").flatMap((line) => {
    const match = line.trim().match(/^(#{2,3})\s+(.*)$/);
    return match ? [{ id: slug(match[2].trim()), title: match[2].trim(), level: match[1].length }] : [];
  });
}

function inline(text) {
  return text.split(/(\*\*.+?\*\*|\*[^*\s][^*]*\*|`.+?`|\[[^\]]+\]\([^)\s]+\))/g).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/|#)[^)\s]+)\)$/);
    if (link) return <Link key={index} href={link[2]} className="link">{link[1]}</Link>;
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={index} className="font-semibold">{part.slice(2, -2)}</strong>;
    if (/^\*[^*]+\*$/.test(part)) return <em key={index}>{part.slice(1, -1)}</em>;
    if (/^`.+`$/.test(part)) return <code key={index} className="bg-current/10 px-1.5 py-0.5 font-[inherit]">{part.slice(1, -1)}</code>;
    return part;
  });
}

const cellsOf = (line) => line.split("|").slice(1, -1).map((cell) => cell.trim());

// Each kind of block: does this line belong to it, and how a run of such lines renders.
const kinds = [
  {
    is: (line) => /^\|.*\|$/.test(line),
    render: (lines) => {
      const [head, ...rows] = lines.filter((line) => !/^\|[\s:|-]+\|$/.test(line)).map(cellsOf);
      return (
        <div className="my-8 overflow-x-auto bg-current/5" tabIndex={0} role="region" aria-label="Table">
          <table className="w-full text-left">
            <thead className="bg-current/10">
              <tr>{head.map((cell, i) => <th key={i} scope="col" className="px-4 py-3 font-semibold">{inline(cell)}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="even:bg-current/5">
                  {row.map((cell, j) => <td key={j} className="px-4 py-3 align-top">{inline(cell)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    },
  },
  {
    is: (line) => /^[-*]\s+/.test(line),
    render: (lines) => (
      <ul className="my-5 list-disc space-y-2 pl-6">
        {lines.map((line, i) => <li key={i}>{inline(line.replace(/^[-*]\s+/, ""))}</li>)}
      </ul>
    ),
  },
  {
    is: (line) => /^\d+\.\s+/.test(line),
    render: (lines) => (
      <ol className="my-5 list-decimal space-y-2 pl-6" start={parseInt(lines[0], 10)}>
        {lines.map((line, i) => <li key={i}>{inline(line.replace(/^\d+\.\s+/, ""))}</li>)}
      </ol>
    ),
  },
  {
    is: (line) => line.startsWith("> "),
    render: (lines) => (
      <blockquote className="my-8 bg-current/10 p-6 text-[1.2em] leading-snug">
        {lines.map((line, i) => <p key={i}>{inline(line.slice(2))}</p>)}
      </blockquote>
    ),
  },
];

export default function ArticleContentRenderer({ content }) {
  if (!content) return null;
  const lines = content.split(/\r?\n/);
  const blocks = [];

  for (let i = 0; i < lines.length; ) {
    const line = lines[i].trim();
    const kind = line !== "---" && kinds.find(({ is }) => is(line));
    const heading = line.match(/^(#{2,3})\s+(.*)$/);

    if (line.startsWith("```")) {
      const end = lines.findIndex((next, j) => j > i && next.trim().startsWith("```"));
      const last = end === -1 ? lines.length : end;
      blocks.push(<pre key={i} className="my-8 overflow-x-auto bg-current/10 p-5 text-sm leading-relaxed">{lines.slice(i + 1, last).join("\n")}</pre>);
      i = last + 1;
    } else if (kind) {
      const start = i;
      const run = [];
      while (i < lines.length && kind.is(lines[i].trim())) run.push(lines[i++].trim());
      blocks.push(<div key={start}>{kind.render(run)}</div>);
    } else {
      if (heading) {
        const Tag = heading[1].length === 2 ? "h2" : "h3";
        blocks.push(
          <Tag key={i} id={slug(heading[2].trim())} className={`scroll-mt-24 ${Tag === "h2" ? "font-display t-sub mb-4 mt-14" : "mb-3 mt-9 text-xl font-semibold"}`}>
            {heading[2].trim()}
          </Tag>
        );
      } else if (line === "---") {
        blocks.push(<div key={i} className="h-10" />);
      } else if (line) {
        blocks.push(<p key={i} className="my-5">{inline(line)}</p>);
      }
      i++;
    }
  }

  return <div className="text-[1.125rem] leading-[1.7] [&>:first-child]:mt-0">{blocks}</div>;
}
