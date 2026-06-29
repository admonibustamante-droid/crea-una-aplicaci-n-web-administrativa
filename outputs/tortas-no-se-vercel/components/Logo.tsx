import { business } from "@/lib/brand";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="brand-ring flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-center">
        <div>
          <p className="font-display text-sm font-black uppercase leading-none text-brand-cream">Tortas</p>
          <p className="font-display text-xs font-black uppercase leading-none text-brand-mustard">No Sé</p>
        </div>
      </div>
      {!compact && (
        <div>
          <p className="font-display text-2xl font-black uppercase leading-none text-brand-cream">
            {business.displayName}
          </p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-brand-mustard">{business.slogan}</p>
        </div>
      )}
    </div>
  );
}
