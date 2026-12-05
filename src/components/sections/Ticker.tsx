const items = ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Python", "React Native", "UI/UX design"];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ltr flex items-center gap-9 whitespace-nowrap pe-9" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} className="flex items-center gap-9">
          <span>{t}</span>
          <span className="text-brand">◆</span>
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="overflow-hidden border-y border-line/70 bg-panel/70" dir="ltr">
      <div className="marq py-[18px] font-display text-xl font-semibold tracking-wide text-muted">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
