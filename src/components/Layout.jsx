import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { Menu, BookOpen } from 'lucide-react';
import Sidebar from './Sidebar';
import SearchBar from './SearchBar';
import { algorithmsById } from '../data';

export default function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { categoryId, algorithmId } = useParams();
  const [searchParams] = useSearchParams();
  const location = useLocation();

  // Close mobile menu and scroll to top on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.search]);

  // Highlight active category whether viewing a category page or an algorithm page
  const activeCategoryId =
    categoryId ||
    searchParams.get('from') ||
    (algorithmId ? algorithmsById[algorithmId]?.categories?.[0] : null);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 border-b-2 border-[#3b2d26] bg-[#f4e8d5]/95 backdrop-blur-sm shadow-[0_2px_0_rgba(59,45,38,0.18)]">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 h-[62px] flex items-center justify-between gap-3">
          {/* Left: Mobile drawer button + Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[3px] border-2 border-[#3b2d26] bg-[#fbf4e9] shadow-[2px_2px_0_#3b2d26] hover:bg-[#e9c25b] cursor-pointer"
              aria-label="Open categories menu"
            >
              <Menu className="w-4.5 h-4.5 text-[#3b2d26]" />
            </button>

            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              aria-label="AlgoVault Home"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[3px] border-2 border-[#3b2d26] bg-[#ef924c] shadow-[2px_2px_0_#3b2d26] group-hover:bg-[#e9c25b] transition-colors">
                <BookOpen className="w-4.5 h-4.5 text-[#3b2d26]" strokeWidth={2.4} />
              </span>
              <div className="hidden sm:block leading-tight">
                <div className="font-pixel text-[15px] tracking-wide text-[#3b2d26]">
                  AlgoVault
                </div>
                <div className="text-[11px] font-mono text-[#6c5a4f]">
                  Your Simple DSA Reference Library.
                </div>
              </div>
            </Link>
          </div>

          {/* Right/Center: Single Search Bar */}
          <div className="flex-1 flex justify-end max-w-md">
            <SearchBar />
          </div>
        </div>
      </header>

      {/* Main Two-Section Layout */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-3 sm:px-5 py-5 flex gap-5 items-start">
        <Sidebar
          activeCategoryId={activeCategoryId}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>

      {/* Minimal Footer */}
      <footer className="mt-8 border-t-2 border-[#3b2d26] bg-[#f4e8d5]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6c5a4f]">
          <span>
            <strong className="text-[#3b2d26]">AlgoVault</strong> — Your Simple DSA Reference Library.
          </span>
          <span className="retro-pill retro-pill-espresso text-[10px]">
            PSEUDOCODE + C++17
          </span>
        </div>
      </footer>
    </div>
  );
}
