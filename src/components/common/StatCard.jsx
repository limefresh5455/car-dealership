export function StatCard({ label, value, icon, suffix = "" }) {
  return (
    <div className="flex flex-col justify-center p-2 rounded-lg bg-muted/50 border border-border/40 w-full max-w-[140px] ">
      <div className="flex items-center gap-1 mb-3">
        <span className="text-primary/70">{icon}</span>
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tight whitespace-nowrap">
          {label}
        </span>
      </div>
      <p className="text-lg font-bold text-foreground leading-tight">
        {value ?? 0}
        <span className="text-[10px] font-normal text-muted-foreground ml-0.5">
          {suffix}
        </span>
      </p>
    </div>
  );
}
