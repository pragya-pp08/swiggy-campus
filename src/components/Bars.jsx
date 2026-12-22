export default function Bars({ rows, color = "bg-swiggy", suffix = "", max }) {
  const m = max || Math.max(...rows.map((r) => r[1]), 1);
  return (
    <div className="space-y-2.5">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-center gap-3 text-sm">
          <span className="w-24 shrink-0 text-xs">{k}</span>
          <div className="h-3 flex-1 rounded-full bg-mist"><div className={`h-3 rounded-full ${color}`} style={{ width: `${(v / m) * 100}%` }} /></div>
          <span className="w-12 text-right text-xs font-semibold">{v}{suffix}</span>
        </div>
      ))}
    </div>
  );
}
