import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Link2 } from 'lucide-react';
import WindowFrame from '../components/WindowFrame';
import DifficultyBadge from '../components/DifficultyBadge';
import { categoryById } from '../data/categories';
import { getAlgorithmsForCategory } from '../data';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = categoryById[categoryId];

  if (!category) {
    return (
      <WindowFrame title="Not Found" accent="orange">
        <div className="space-y-4 text-center py-6">
          <p className="font-mono text-sm text-[#5c4b40]">
            The requested category could not be found.
          </p>
          <Link to="/" className="retro-btn">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </WindowFrame>
    );
  }

  const algorithms = getAlgorithmsForCategory(category.id);

  return (
    <div className="space-y-5">
      {/* Category Header Window */}
      <WindowFrame
        title={`Category / ${category.name}`}
        accent={category.accent || 'teal'}
        rightSlot={
          <span className="hidden sm:inline-block text-[10.5px] px-2 py-0.5 bg-[#fbf4e9] text-[#3b2d26] border border-[#3b2d26] rounded-[2px] font-mono">
            {algorithms.length} Algorithms
          </span>
        }
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#3b2d26] tracking-tight">
              {category.name}
            </h1>
            <span className="sm:hidden retro-pill bg-[#fbf4e9] text-[#3b2d26]">
              {algorithms.length} items
            </span>
          </div>
          <p className="text-[14.5px] text-[#534238] leading-relaxed max-w-3xl">
            {category.description}
          </p>
        </div>
      </WindowFrame>

      {/* Algorithm Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {algorithms.map((algo, index) => {
          const isShared = algo.categories && algo.categories.length > 1 && algo.categories[0] !== category.id;
          const primaryCategory = algo.categories?.[0] ? categoryById[algo.categories[0]] : null;

          return (
            <article key={algo.id} className="algo-card flex flex-col justify-between p-4 gap-3.5">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#8d796c]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {isShared && primaryCategory && (
                      <span
                        className="retro-pill retro-pill-shared"
                        title={`Shared page from ${primaryCategory.name}`}
                      >
                        <Link2 className="w-2.5 h-2.5" />
                        {primaryCategory.shortName}
                      </span>
                    )}
                    <DifficultyBadge difficulty={algo.difficulty} />
                  </div>
                </div>

                <h2 className="text-[17px] font-bold text-[#3b2d26] leading-snug">
                  {algo.name}
                </h2>

                <p className="text-[13.5px] text-[#5c4b40] leading-relaxed">
                  {algo.shortDescription}
                </p>
              </div>

              <div className="pt-2 border-t border-dashed border-[#cbb8a0] flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#6c5a4f]">
                  {algo.complexity?.worstTime || ''}
                </span>
                <Link
                  to={`/algorithm/${algo.id}?from=${category.id}`}
                  className="retro-btn text-xs py-1.5 px-3"
                >
                  <span>View Algorithm</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
