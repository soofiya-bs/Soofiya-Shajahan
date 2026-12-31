import type { DiagramColumn, Tint } from "@/content/projects";

const fills: Record<Tint, string> = { lav: "#e4ddfb", mint: "#cdefe0", peach: "#ffdccb", sky: "#d3e7fc", butter: "#ffedb8" };
const WIDTH = 316;
const GAP = 60;
const HEAD = 62;
const ROW = 54;
const PAD = 18;
const height = (column: DiagramColumn) => HEAD + column.items.length * ROW + PAD - 8;

function Column({ column, x, y, h }: { column: DiagramColumn; x: number; y: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="#252238">
      <rect width={WIDTH} height={h} rx="24" fill={fills[column.tint]} />
      <text x={PAD + 4} y="39" fontSize="20" fontWeight="600">{column.title}</text>
      {column.items.map((item, i) => (
        <g key={item} transform={`translate(${PAD} ${HEAD + i * ROW})`}>
          <rect width={WIDTH - PAD * 2} height={ROW - 8} rx="12" fill="#fff" />
          <text x="14" y="29" fontSize="16" fontWeight="500">{item}</text>
        </g>
      ))}
    </g>
  );
}

const Arrow = ({ d, head }: { d: string; head: string }) => (
  <g fill="none" stroke="#5b45b8" strokeWidth="2"><path d={d} strokeDasharray="6 5" /><path d={head} strokeLinecap="round" strokeLinejoin="round" /></g>
);

/** One set of data, drawn across on wide screens and down on small ones so the text stays readable. */
export function Diagram({ id, title, description, columns }: { id: string; title: string; description: string; columns: DiagramColumn[] }) {
  const tallest = Math.max(...columns.map(height));
  const across = columns.length * WIDTH + (columns.length - 1) * GAP;
  const starts = columns.map((_, i) => columns.slice(0, i).reduce((sum, c) => sum + height(c) + GAP, 0));
  const down = columns.reduce((sum, c) => sum + height(c) + GAP, -GAP);
  const label = (layout: string) => ({ role: "img", "aria-labelledby": `${id}-${layout}-t ${id}-${layout}-d` });
  const text = (layout: string) => (<><title id={`${id}-${layout}-t`}>{title}</title><desc id={`${id}-${layout}-d`}>{description}</desc></>);

  return (
    <>
      <svg {...label("wide")} viewBox={`0 0 ${across} ${tallest}`} className="hidden h-auto w-full lg:block">
        {text("wide")}
        {columns.map((column, i) => {
          const x = i * (WIDTH + GAP);
          const y = tallest / 2;
          return (
            <g key={column.title}>
              <Column column={column} x={x} y={0} h={tallest} />
              {i > 0 && <Arrow d={`M${x - GAP + 6} ${y}H${x - 8}`} head={`M${x - 15} ${y - 7}l7 7-7 7`} />}
            </g>
          );
        })}
      </svg>
      <svg {...label("tall")} viewBox={`0 0 ${WIDTH} ${down}`} className="mx-auto h-auto w-full max-w-[400px] lg:hidden">
        {text("tall")}
        {columns.map((column, i) => {
          const y = starts[i] ?? 0;
          return (
            <g key={column.title}>
              <Column column={column} x={0} y={y} h={height(column)} />
              {i > 0 && <Arrow d={`M${WIDTH / 2} ${y - GAP + 6}V${y - 8}`} head={`M${WIDTH / 2 - 7} ${y - 15}l7 7 7-7`} />}
            </g>
          );
        })}
      </svg>
    </>
  );
}
