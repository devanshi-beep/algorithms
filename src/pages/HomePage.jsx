import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import WindowFrame from '../components/WindowFrame';
import { categories } from '../data/categories';
import { allAlgorithms } from '../data';

export default function HomePage() {
  return (
    <div className="space-y-6">
      {/* Intro Window */}
      <WindowFrame title="AlgoVault.exe — Welcome" accent="teal">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-pixel text-2xl sm:text-3xl text-[#3b2d26] tracking-wide">
              AlgoVault
            </h1>
            <p className="text-base font-medium text-[#4a3a31]">
              Your Simple DSA Reference Library.
            </p>
            <p className="text-sm text-[#5c4b40] leading-relaxed">
              Browse 14 core data structure categories to read clear, language-independent
              pseudocode, matching C++17 implementations, complexity tables, and concise
              dry-run examples — all offline and distraction-free.
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col gap-2 shrink-0">
            <span className="retro-pill retro-pill-espresso justify-center">
              {categories.length} Categories
            </span>
            <span className="retro-pill bg-[#fbf4e9] text-[#3b2d26] justify-center">
              {allAlgorithms.length} Algorithms
            </span>
            <span className="retro-pill bg-[#e9c25b] text-[#3b2d26] justify-center">
              C++17 Ready
            </span>
          </div>
        </div>
      </WindowFrame>

      {/* Categories Index Grid */}
      <div>
        <div className="flex items-center justify-between mb-3 px-0.5">
          <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-[#3b2d26]">
            Data Structures
          </h2>
          <span className="text-xs font-mono text-[#5c4b40]">
            Select a category to browse
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className="group block focus:outline-none"
            >
              <div className="algo-card h-full overflow-hidden flex flex-col">
                <div
                  className={`retro-titlebar ${
                    {
                      teal: 'retro-titlebar-teal',
                      orange: 'retro-titlebar-orange',
                      mustard: 'retro-titlebar-mustard',
                      blue: 'retro-titlebar-blue',
                      sage: 'retro-titlebar-sage',
                    }[cat.accent] || 'retro-titlebar-teal'
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="text-[10.5px] px-1.5 py-0.5 bg-[#fbf4e9] text-[#3b2d26] border border-[#3b2d26] rounded-[2px] shrink-0">
                    {cat.algorithms.length}
                  </span>
                </div>

                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <p className="text-[13.5px] text-[#534238] leading-relaxed line-clamp-3">
                    {cat.description}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-dashed border-[#cbb8a0]">
                    <span className="font-mono text-xs text-[#6c5a4f]">
                      {cat.algorithms.length} algorithms
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#3b2d26] group-hover:translate-x-0.5 transition-transform">
                      Open <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
