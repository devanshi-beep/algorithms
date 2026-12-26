import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Info, ListChecks } from 'lucide-react';
import WindowFrame from '../components/WindowFrame';
import CodeBlock from '../components/CodeBlock';
import DifficultyBadge from '../components/DifficultyBadge';
import { algorithmsById, getAlgorithmsForCategory } from '../data';
import { categoryById } from '../data/categories';

export default function AlgorithmPage() {
  const { algorithmId } = useParams();
  const [searchParams] = useSearchParams();
  const algo = algorithmsById[algorithmId];

  if (!algo) {
    return (
      <WindowFrame title="Algorithm Not Found" accent="orange">
        <div className="space-y-4 text-center py-6">
          <p className="font-mono text-sm text-[#5c4b40]">
            No algorithm page found for "{algorithmId}".
          </p>
          <Link to="/" className="retro-btn">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </WindowFrame>
    );
  }

  const fromCatId = searchParams.get('from');
  const activeCategoryId =
    fromCatId && algo.categories.includes(fromCatId)
      ? fromCatId
      : algo.categories[0];
  const activeCategory = categoryById[activeCategoryId];
  const siblings = activeCategory ? getAlgorithmsForCategory(activeCategory.id) : [];
  const currentIdx = siblings.findIndex((item) => item.id === algo.id);
  const prevAlgo = currentIdx > 0 ? siblings[currentIdx - 1] : null;
  const nextAlgo =
    currentIdx >= 0 && currentIdx < siblings.length - 1 ? siblings[currentIdx + 1] : null;

  return (
    <div className="space-y-5 max-w-4xl">
      {/* Compact Breadcrumb Back Link */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to={activeCategory ? `/category/${activeCategory.id}` : '/'}
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#3b2d26] bg-[#fbf4e9] px-2.5 py-1.5 border-[1.5px] border-[#3b2d26] rounded-[3px] shadow-[2px_2px_0_#3b2d26] hover:bg-[#e9c25b] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to {activeCategory ? activeCategory.name : 'Home'}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-1.5">
          {algo.categories.map((cid) => {
            const cat = categoryById[cid];
            if (!cat) return null;
            return (
              <Link
                key={cid}
                to={`/category/${cid}`}
                className={`retro-pill hover:bg-[#e9c25b] hover:text-[#3b2d26] transition-colors ${
                  cid === activeCategoryId
                    ? 'retro-pill-espresso'
                    : 'bg-[#fbf4e9] text-[#3b2d26]'
                }`}
              >
                {cat.shortName}
              </Link>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: Introduction */}
      <WindowFrame
        title="01 · Introduction"
        accent="mustard"
        rightSlot={<DifficultyBadge difficulty={algo.difficulty} />}
      >
        <div className="space-y-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#3b2d26] tracking-tight">
              {algo.name}
            </h1>
            {algo.versionNote && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#4a3a31] bg-[#fbf4e9] border border-[#3b2d26] px-2 py-0.5 rounded-[2px]">
                <Info className="w-3.5 h-3.5 text-[#2b549f]" />
                Version: {algo.versionNote}
              </p>
            )}
          </div>

          <p className="text-[15px] text-[#3b2d26] leading-relaxed">
            {algo.introduction.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="bg-[#fbf4e9] border-[1.5px] border-[#3b2d26] rounded-[3px] p-3.5">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#216d6a] mb-1.5">
                What does it do?
              </h2>
              <p className="text-[13.5px] text-[#4a3a31] leading-relaxed">
                {algo.introduction.whatItDoes}
              </p>
            </div>

            <div className="bg-[#fbf4e9] border-[1.5px] border-[#3b2d26] rounded-[3px] p-3.5">
              <h2 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b5471c] mb-1.5">
                When should we use it?
              </h2>
              <p className="text-[13.5px] text-[#4a3a31] leading-relaxed">
                {algo.introduction.whenToUse}
              </p>
            </div>
          </div>
        </div>
      </WindowFrame>

      {/* SECTION 2: Pseudocode */}
      <section aria-label="Pseudocode">
        <CodeBlock
          label="02 · PSEUDOCODE"
          code={algo.pseudocode}
          language="pseudocode"
          accent="teal"
        />
      </section>

      {/* SECTION 3: C++17 Implementation */}
      <section aria-label="C++17 Implementation">
        <CodeBlock
          label="03 · C++17 IMPLEMENTATION"
          code={algo.cppCode}
          language="cpp"
          accent="orange"
        />
      </section>

      {/* SECTION 4: Complexity Analysis */}
      <WindowFrame
        title="04 · COMPLEXITY ANALYSIS"
        accent="blue"
        rightSlot={<Clock className="w-3.5 h-3.5 opacity-90" />}
      >
        <div className="space-y-4">
          <div className="overflow-x-auto">
            <table className="retro-table">
              <thead>
                <tr>
                  <th className="w-1/2">Complexity</th>
                  <th className="w-1/2">Value</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-medium">Best Time</td>
                  <td className="font-mono font-bold text-[#216d6a]">
                    {algo.complexity.bestTime}
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Average Time</td>
                  <td className="font-mono font-bold text-[#2b549f]">
                    {algo.complexity.averageTime}
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Worst Time</td>
                  <td className="font-mono font-bold text-[#b5471c]">
                    {algo.complexity.worstTime}
                  </td>
                </tr>
                <tr>
                  <td className="font-medium">Space</td>
                  <td className="font-mono font-bold text-[#3b2d26]">
                    {algo.complexity.space}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-[14px] text-[#4a3a31] leading-relaxed bg-[#fbf4e9] border-l-4 border-[#7b9ce0] px-3.5 py-2.5 border-y border-r border-y-[#3b2d26]/30 border-r-[#3b2d26]/30 rounded-r-[2px]">
            {algo.complexity.explanation}
          </p>
        </div>
      </WindowFrame>

      {/* SECTION 5: Simple Example / Dry Run */}
      <WindowFrame
        title="05 · Simple Example / Dry Run"
        accent="mustard"
        rightSlot={<ListChecks className="w-3.5 h-3.5 opacity-90" />}
      >
        <div className="space-y-4">
          <div className="bg-[#fbf4e9] border-[1.5px] border-[#3b2d26] rounded-[3px] p-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6c5a4f] block mb-1">
              Input
            </span>
            <code className="text-[13.5px] font-mono text-[#3b2d26] break-words">
              {algo.example.input}
            </code>
          </div>

          {algo.example.table && (
            <div className="overflow-x-auto">
              <table className="retro-table">
                <thead>
                  <tr>
                    {algo.example.table.headers.map((header, idx) => (
                      <th key={idx}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {algo.example.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="font-mono text-[12.5px]">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {algo.example.steps && algo.example.steps.length > 0 && (
            <ol className="list-decimal list-inside space-y-1.5 text-[13.5px] text-[#3b2d26] bg-[#fbf4e9] border-[1.5px] border-[#3b2d26]/40 rounded-[3px] p-3.5">
              {algo.example.steps.map((step, idx) => (
                <li key={idx} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          )}

          <div className="bg-[#cde8c9]/70 border-[1.5px] border-[#3b2d26] rounded-[3px] p-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#214e1e] block mb-1">
              Output
            </span>
            <code className="text-[13.5px] font-mono font-semibold text-[#1d3e1b] break-words">
              {algo.example.output}
            </code>
          </div>
        </div>
      </WindowFrame>

      {/* Previous / Next within Category */}
      {(prevAlgo || nextAlgo) && (
        <nav
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2"
          aria-label="Adjacent algorithms"
        >
          {prevAlgo ? (
            <Link
              to={`/algorithm/${prevAlgo.id}?from=${activeCategory.id}`}
              className="retro-btn justify-start text-left"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="truncate">Prev: {prevAlgo.name}</span>
            </Link>
          ) : (
            <span />
          )}

          {nextAlgo && (
            <Link
              to={`/algorithm/${nextAlgo.id}?from=${activeCategory.id}`}
              className="retro-btn retro-btn-teal justify-end text-right"
            >
              <span className="truncate">Next: {nextAlgo.name}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
