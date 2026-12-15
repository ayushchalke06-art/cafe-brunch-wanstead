import { Star } from 'lucide-react';

export function RatingBadge({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-cream/90 shadow-card backdrop-blur ${
        compact ? 'px-3 py-1.5' : 'px-4 py-2'
      }`}
    >
      <span className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className={`${compact ? 'h-3 w-3' : 'h-4 w-4'} fill-gold text-gold`} strokeWidth={1} />
        ))}
      </span>
      <span className={`font-semibold text-espresso ${compact ? 'text-xs' : 'text-sm'}`}>4.9</span>
      {!compact && (
        <span className="text-xs font-medium text-espresso-soft">Google Rating · 532 Reviews</span>
      )}
      {compact && <span className="text-xs font-medium text-espresso-soft">532 Reviews</span>}
    </div>
  );
}
