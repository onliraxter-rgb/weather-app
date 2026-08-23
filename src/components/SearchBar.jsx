import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, X, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, onDetectLocation, getSuggestions, loading }) => {
  const [query,     setQuery]     = useState('');
  const [sugs,      setSugs]      = useState([]);
  const [open,      setOpen]      = useState(false);
  const [sugLoad,   setSugLoad]   = useState(false);
  const debounceRef = useRef(null);
  const inputRef    = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.length < 2) { setSugs([]); setOpen(false); return; }
    setSugLoad(true);
    debounceRef.current = setTimeout(async () => {
      const r = await getSuggestions(query);
      setSugs(r); setOpen(r.length > 0); setSugLoad(false);
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [query, getSuggestions]);

  const submit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query.trim());
    setOpen(false);
    inputRef.current?.blur();
  };

  const pick = (s) => {
    setQuery(s.display);
    setOpen(false);
    onSearch(s.display);
    inputRef.current?.blur();
  };

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <form onSubmit={submit} className="flex gap-2">

        {/* Input */}
        <div className="flex-1 relative">
          <div
            className="flex items-center gap-3 px-4 h-11 rounded-2xl border transition-all"
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            {loading || sugLoad
              ? <Loader2 size={16} className="animate-spin flex-shrink-0" style={{ color: 'var(--text3)' }} />
              : <Search size={16} className="flex-shrink-0" style={{ color: 'var(--text3)' }} />
            }
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => sugs.length && setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 150)}
              placeholder="Search city..."
              className="search-input flex-1 bg-transparent text-sm font-medium min-w-0"
              style={{ color: 'var(--text)' }}
            />
            {query && (
              <button type="button" onClick={() => { setQuery(''); setSugs([]); setOpen(false); inputRef.current?.focus(); }}>
                <X size={14} style={{ color: 'var(--text3)' }} />
              </button>
            )}
          </div>

          {/* Suggestions */}
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: .98 }}
                animate={{ opacity: 1, y: 4,  scale: 1 }}
                exit={{   opacity: 0, y: -6, scale: .98 }}
                transition={{ duration: .15 }}
                className="absolute top-full left-0 right-0 z-50 rounded-2xl overflow-hidden"
                style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }}
              >
                {sugs.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onMouseDown={() => pick(s)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--bg)]"
                    style={{ borderBottom: i < sugs.length - 1 ? '1px solid var(--border-soft)' : 'none' }}
                  >
                    <MapPin size={13} style={{ color: 'var(--text3)', flexShrink: 0 }} />
                    <span className="text-sm truncate" style={{ color: 'var(--text)' }}>{s.display}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Search btn */}
        <motion.button
          type="submit"
          disabled={!query.trim()}
          whileTap={{ scale: .95 }}
          className="h-11 px-5 rounded-2xl text-sm font-semibold transition-colors disabled:opacity-40"
          style={{ background: 'var(--text)', color: 'var(--card)' }}
        >
          Go
        </motion.button>

        {/* Location btn */}
        <motion.button
          type="button"
          onClick={onDetectLocation}
          whileTap={{ scale: .95 }}
          title="Use my location"
          className="h-11 w-11 flex items-center justify-center rounded-2xl flex-shrink-0 transition-colors"
          style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-sm)' }}
        >
          <div className="relative">
            <MapPin size={16} style={{ color: 'var(--text2)' }} />
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-green-500 rounded-full pulse-ring" />
          </div>
        </motion.button>
      </form>
    </div>
  );
};

export default SearchBar;
