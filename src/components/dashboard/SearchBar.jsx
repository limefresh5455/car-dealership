import { useState, useEffect, useRef } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Search, X } from "lucide-react";

export function SearchBar({ onSearch, onClear, isLoading }) {
  const [query, setQuery] = useState("");
  const isInitialMount = useRef(true);

  useEffect(() => {
    // Skip only on the very first mount
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    const trimmed = query.trim();

    if (!trimmed) {
      onClear();
      return;
    }

    const timer = setTimeout(() => {
      onSearch(trimmed);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmed = query.trim();

    if (!trimmed) {
      onClear();
      return;
    }

    onSearch(trimmed);
  };

  const handleClear = () => {
    setQuery("");
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3 w-full">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search by dealer name or brand..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10 pr-10"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <Button type="submit" disabled={isLoading}>
        Search
      </Button>
    </form>
  );
}
