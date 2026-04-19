interface SpecRow {
  label: string;
  value: string;
}

interface SpecTableProps {
  specs: SpecRow[];
  className?: string;
}

export function SpecTable({ specs, className = "" }: SpecTableProps) {
  return (
    <div
      className={`rounded border border-border overflow-hidden ${className}`}
    >
      <table className="w-full text-sm">
        <tbody>
          {specs.map((row, i) => (
            <tr
              key={row.label}
              className={i % 2 === 0 ? "bg-muted/40" : "bg-card"}
            >
              <td className="px-4 py-2.5 font-medium text-foreground/70 w-2/5 border-r border-border whitespace-nowrap">
                {row.label}
              </td>
              <td className="px-4 py-2.5 text-foreground font-mono text-xs">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
