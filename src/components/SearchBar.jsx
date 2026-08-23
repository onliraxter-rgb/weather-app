import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, X, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, onDetectLocation, getSuggestions, loading }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [sugLoading, setSugLoading] = useState(false);
  const debounceRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (query.length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    setSugLoading(true);
    debounceRef.current = setTimeout(async () => {
      const results = await getSuggestions(query);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
      setSugLoading(false);
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [query, getSuggestions]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    onSearch(query.trim());
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const handleSuggestionClick = (sug) => {
    setQuery(sug.display);
    setShowSuggestions(false);
    onSearch(sug.name + (sug.state ? `,${sug.state}` : '') + `,${sug.country}`);
    inputRef.current?.blur();
  };

  const clearInput = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-2">
        {/* Search Input */}
        <motion.div
          className="flex-1 relative"
          animate={{ scale: isFocused ? 1.01 : 1 }}
          transition={{ duration: 0.2 }}
        >
          <div className="glass rounded-2xl flex items-center px-4 gap-3 h-14 shadow-lg shadow-black/20">
            {loading || sugLoading ? (
              <Loader2 size={18} className="text-white/60 animate-spin flex-shrink-0" />
            ) : (
              <Search size={18} className="text-white/60 flex-shrink-0" />
            )}
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => {
                setIsFocused(false);
                setTimeout(() => setShowSuggestions(false), 150);
              }}
              placeholder="Search city, country..."
              className="flex-1 bg-transparent text-white placeholder-white/40 outline-none text-sm font-medium search-input min-w-0"
            />
            {query && (
              <motion.button
                type="button"
                onClick={clearInput}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="text-white/40 hover:text-white/80 transition-colors flex-shrink-0"
              >
                <X size={16} />
              </motion.button>
            )}
          </div>

          {/* Suggestions Dropdown */}
          <AnimatePresence>
            {showSuggestions && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 4, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-0 right-0 z-50 glass rounded-2xl overflow-hidden shadow-2xl shadow-black/40"
              >
                {suggestions.map((sug, i) => (
                  <button
                    key={i}
                    type="button"
                    onMouseDown={() => handleSuggestionClick(sug)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors text-left border-b border-white/5 last:border-0"
                  >
                    <MapPin size={14} className="text-white/40 flex-shrink-0" />
                    <span className="text-white/90 text-sm font-medium truncate">{sug.display}</span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Search Button */}
        <motion.button
          type="submit"
          disabled={!query.trim()}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glass h-14 px-6 rounded-2xl text-white font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:bg-white/15 shadow-lg shadow-black/20"
        >
          Search
        </motion.button>

        {/* Location Button */}
        <motion.button
          type="button"
          onClick={onDetectLocation}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Use my location"
          className="glass h-14 w-14 flex items-center justify-center rounded-2xl text-white hover:bg-white/15 transition-all flex-shrink-0 shadow-lg shadow-black/20"
        >
          <div className="relative">
            <MapPin size={18} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full pulse-ring" />
          </div>
        </motion.button>
      </form>
    </div>
  );
};

export default SearchBar;
