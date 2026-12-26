import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, FolderOpen, FileCode2, X } from 'lucide-react';
import { searchLibrary } from '../data';
import { categoryById } from '../data/categories';
import DifficultyBadge from './DifficultyBadge';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return { categories: [], algorithms: [] };
    return searchLibrary(trimmed);
  }, [query]);

  const flatItems = useMemo(() => {
    const items = [];
    for (const cat of results.categories) {
      items.push({ type: 'category', data: cat, to: `/category/${cat.id}` });
    }
    for (const algo of results.algorithms) {
      const primaryCategory = algo.categories?.[0] || 'arrays';
      items.push({
        type: 'algorithm',
        data: algo,
        to: `/algorithm/${algo.id}?from=${primaryCategory}`,
      });
    }
    return items;
  }, [results]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside);
  }, []);

  const closeAndClear = () => {
    setQuery('');
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!isOpen || flatItems.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = flatItems[activeIndex] || flatItems[0];
      if (target) {
        navigate(target.to);
        closeAndClear();
      }
    }
  };

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative w-full max-w-md z-50">
      <div className="retro-search-wrap">
        <div className="retro-search-icon" aria-hidden="true">
          <Search className="w-4 h-4" strokeWidth={2.5} />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search algorithms..."
          className="w-full px-3 py-1.5 bg-transparent text-sm text-[#3b2d26] placeholder:text-[#8d796c] font-mono focus:outline-none"
          aria-label="Search data structures or algorithms"
          aria-expanded={showDropdown}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="px-2 text-[#6c5a4f] hover:text-[#3b2d26] cursor-pointer"
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div className="absolute left-0 right-0 mt-1.5 z-50 retro-window max-h-[65vh] overflow-y-auto">
          <div className="retro-titlebar retro-titlebar-espresso py-1">
            <span>Search Results</span>
            <span className="text-[10px] opacity-80">{flatItems.length} found</span>
          </div>

          {flatItems.length === 0 ? (
            <div className="p-4 text-sm text-[#6c5a4f] font-mono text-center">
              No matches for "{query.trim()}"
            </div>
          ) : (
            <ul className="divide-y divide-[#d8c8b3]">
              {flatItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                if (item.type === 'category') {
                  return (
                    <li key={`cat-${item.data.id}`}>
                      <Link
                        to={item.to}
                        onClick={closeAndClear}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`w-full text-left px-3 py-2.5 flex items-center gap-2.5 cursor-pointer transition-colors ${
                          isActive ? 'bg-[#e9c25b]/60' : 'bg-[#fbf4e9]'
                        }`}
                      >
                        <span className="p-1 bg-[#73bcb7] border border-[#3b2d26] rounded-[2px] shrink-0">
                          <FolderOpen className="w-3.5 h-3.5 text-[#3b2d26]" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-[#3b2d26] truncate">
                            {item.data.name}
                          </div>
                          <div className="text-[11px] font-mono text-[#6c5a4f]">
                            Category · {item.data.algorithms.length} algorithms
                          </div>
                        </div>
                      </Link>
                    </li>
                  );
                }

                const primaryCat = categoryById[item.data.categories?.[0]];
                return (
                  <li key={`algo-${item.data.id}`}>
                    <Link
                      to={item.to}
                      onClick={closeAndClear}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        isActive ? 'bg-[#e9c25b]/60' : 'bg-[#fbf4e9]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="p-1 bg-[#ef924c] border border-[#3b2d26] rounded-[2px] shrink-0">
                          <FileCode2 className="w-3.5 h-3.5 text-[#3b2d26]" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#3b2d26] truncate">
                            {item.data.name}
                          </div>
                          <div className="text-[11px] font-mono text-[#6c5a4f] truncate">
                            {item.data.categories
                              .map((cid) => categoryById[cid]?.shortName || cid)
                              .join(' · ') || primaryCat?.name}
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0">
                        <DifficultyBadge difficulty={item.data.difficulty} />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
