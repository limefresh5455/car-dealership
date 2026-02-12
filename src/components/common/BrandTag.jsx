import { X } from 'lucide-react';

export function BrandTag({ brand, onRemove }) {
  return (
    <span className="brand-tag">
      {brand}
      {onRemove && (
        <button
          type="button"
          onClick={() => onRemove(brand)}
          className="hover:text-destructive transition-colors"
          aria-label={`Remove ${brand}`}
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  );
}
