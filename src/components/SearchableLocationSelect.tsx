import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, MapPin, Search } from 'lucide-react';
import { KARNATAKA_LOCATIONS } from '../data/kstbcaData';

interface SearchableLocationSelectProps {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
}

export function SearchableLocationSelect({
  value,
  onChange,
  hasError = false,
}: SearchableLocationSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KARNATAKA_LOCATIONS;
    return KARNATAKA_LOCATIONS.filter((loc) => loc.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setQuery('');
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full cursor-pointer items-center justify-between rounded-lg border bg-white px-3.5 py-2.5 text-left text-sm transition-colors focus:ring-2 focus:ring-[#DD1110]/20 focus:outline-none ${
          hasError
            ? 'border-[#DD1110] ring-1 ring-[#DD1110]/20'
            : 'border-[#171311]/15 hover:border-[#171311]/30 focus:border-[#DD1110]'
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2.5 truncate">
          <MapPin className="h-4 w-4 shrink-0 text-[#DD1110]" />
          <span className={value ? 'text-[#171311]' : 'text-[#8C8275]'}>
            {value || 'Search or select your district / city'}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#5A5147] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-[#171311]/15 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-[#171311]/10 bg-[#FAF4E6]/60 px-3 py-2">
            <Search className="h-3.5 w-3.5 text-[#5A5147]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type Karnataka district or city..."
              className="w-full bg-transparent text-xs text-[#171311] placeholder-[#8C8275] focus:outline-none"
            />
          </div>

          <ul
            role="listbox"
            className="kst-scroll max-h-52 overflow-y-auto py-1"
          >
            {filtered.length === 0 ? (
              <li className="px-3.5 py-2.5 text-xs text-[#8C8275]">
                No matching district found. Choose &ldquo;Other (Specify)&rdquo;.
              </li>
            ) : (
              filtered.map((location) => {
                const selected = value === location;
                return (
                  <li key={location} role="option" aria-selected={selected}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(location);
                        setOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-sm transition-colors ${
                        selected
                          ? 'bg-[#DD1110]/10 font-semibold text-[#DD1110]'
                          : 'text-[#171311] hover:bg-[#FAF4E6]'
                      }`}
                    >
                      <span>{location}</span>
                      {selected && <Check className="h-4 w-4 text-[#DD1110]" />}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
