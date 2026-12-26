import { Link } from 'react-router-dom';
import {
  LayoutGrid,
  Layers,
  Type,
  Link2,
  SquareStack,
  ArrowLeftRight,
  Hash,
  GitFork,
  Binary,
  Triangle,
  Share2,
  GitBranch,
  Combine,
  Cpu,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { categories } from '../data/categories';

const CATEGORY_ICONS = {
  arrays: LayoutGrid,
  'dynamic-arrays': Layers,
  strings: Type,
  'linked-lists': Link2,
  stack: SquareStack,
  'queue-deque': ArrowLeftRight,
  hashing: Hash,
  trees: GitFork,
  bst: Binary,
  'heap-pq': Triangle,
  graphs: Share2,
  trie: GitBranch,
  dsu: Combine,
  'advanced-ds': Cpu,
};

const ACCENT_DOT = {
  teal: 'bg-[#73bcb7]',
  orange: 'bg-[#ef924c]',
  mustard: 'bg-[#e9c25b]',
  blue: 'bg-[#7b9ce0]',
  sage: 'bg-[#73b76f]',
};

export default function Sidebar({
  activeCategoryId,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const navContent = (isCompact) => (
    <div className="flex flex-col h-full">
      {/* Sidebar Retro Window Header */}
      <div className="retro-titlebar retro-titlebar-teal shrink-0">
        {!isCompact && <span className="truncate font-mono">Categories</span>}
        <div className={`flex items-center gap-1.5 ${isCompact ? 'mx-auto' : 'ml-auto'}`}>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden lg:inline-flex items-center justify-center p-0.5 rounded-[2px] border border-[#3b2d26] bg-[#fbf4e9] hover:bg-[#e9c25b] text-[#3b2d26] cursor-pointer"
            title={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCompact ? (
              <PanelLeftOpen className="w-3.5 h-3.5" />
            ) : (
              <PanelLeftClose className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden inline-flex items-center justify-center p-0.5 rounded-[2px] border border-[#3b2d26] bg-[#fbf4e9] text-[#3b2d26] cursor-pointer"
            aria-label="Close categories menu"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable Category List */}
      <nav
        className="flex-1 overflow-y-auto p-2 space-y-1 bg-[#f4e8d5]"
        aria-label="Data Structure Categories"
      >
        {categories.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id] || LayoutGrid;
          const isActive = cat.id === activeCategoryId;
          const dotColor = ACCENT_DOT[cat.accent] || 'bg-[#73bcb7]';

          return (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              onClick={onCloseMobile}
              title={isCompact ? `${cat.name} (${cat.algorithms.length})` : undefined}
              className={`flex items-center gap-2.5 rounded-[3px] border-[1.5px] px-2.5 py-2 text-sm font-medium transition-all ${
                isCompact ? 'justify-center px-1.5' : ''
              } ${
                isActive
                  ? 'sidebar-link-active border-[#3b2d26]'
                  : 'sidebar-link-idle border-transparent hover:border-[#3b2d26]/40 text-[#3b2d26]'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-6 h-6 rounded-[2px] border border-[#3b2d26] shrink-0 ${
                  isActive ? 'bg-[#e9c25b] text-[#3b2d26]' : `${dotColor} text-[#3b2d26]`
                }`}
              >
                <Icon className="w-3.5 h-3.5" strokeWidth={2.2} />
              </span>

              {!isCompact && (
                <>
                  <span className="flex-1 text-[13px] leading-snug">
                    {cat.name}
                  </span>
                  <span
                    className={`font-mono text-[10.5px] px-1.5 py-0.5 rounded-[2px] border shrink-0 ${
                      isActive
                        ? 'border-[#f4e8d5]/40 text-[#f4e8d5] bg-[#524036]'
                        : 'border-[#3b2d26]/25 text-[#6c5a4f] bg-[#fbf4e9]'
                    }`}
                  >
                    {cat.algorithms.length}
                  </span>
                </>
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-[width] duration-200 ease-in-out ${
          collapsed ? 'w-[66px]' : 'w-[292px]'
        }`}
      >
        <div className="sticky top-[78px] h-[calc(100vh-100px)] retro-window overflow-hidden">
          {navContent(collapsed)}
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-[#3b2d26]/45 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[285px] max-w-[85vw] h-full p-3">
            <div className="h-full retro-window overflow-hidden">{navContent(false)}</div>
          </aside>
        </div>
      )}
    </>
  );
}
