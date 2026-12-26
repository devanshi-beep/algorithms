import { categories, categoryById } from './categories.js';
import { arraysAlgorithms } from './algorithms/arrays.js';
import { dynamicArraysAlgorithms } from './algorithms/dynamicArrays.js';
import { stringsAlgorithms } from './algorithms/strings.js';
import { linkedListsAlgorithms } from './algorithms/linkedLists.js';
import { stackAlgorithms } from './algorithms/stack.js';
import { queueDequeAlgorithms } from './algorithms/queueDeque.js';
import { hashingAlgorithms } from './algorithms/hashing.js';
import { treesAlgorithms } from './algorithms/trees.js';
import { bstAlgorithms } from './algorithms/bst.js';
import { heapPqAlgorithms } from './algorithms/heapPq.js';
import { graphsAlgorithms } from './algorithms/graphs.js';
import { trieAlgorithms } from './algorithms/trie.js';
import { dsuAlgorithms } from './algorithms/dsu.js';
import { advancedDsAlgorithms } from './algorithms/advancedDs.js';

export const algorithmsById = {
  ...arraysAlgorithms,
  ...dynamicArraysAlgorithms,
  ...stringsAlgorithms,
  ...linkedListsAlgorithms,
  ...stackAlgorithms,
  ...queueDequeAlgorithms,
  ...hashingAlgorithms,
  ...treesAlgorithms,
  ...bstAlgorithms,
  ...heapPqAlgorithms,
  ...graphsAlgorithms,
  ...trieAlgorithms,
  ...dsuAlgorithms,
  ...advancedDsAlgorithms,
};

export const allAlgorithms = Object.values(algorithmsById);

export function getAlgorithmsForCategory(categoryId) {
  const category = categoryById[categoryId];
  if (!category) return [];
  return category.algorithms.map((id) => algorithmsById[id]).filter(Boolean);
}

export function searchLibrary(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return { categories: [], algorithms: [] };

  const matchedCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(query) ||
      cat.shortName.toLowerCase().includes(query)
  );

  const matchedAlgorithms = allAlgorithms
    .filter((algo) => {
      if (algo.name.toLowerCase().includes(query)) return true;
      if (algo.shortDescription?.toLowerCase().includes(query)) return true;
      if (
        algo.categories?.some((cid) =>
          categoryById[cid]?.name.toLowerCase().includes(query)
        )
      ) {
        return true;
      }
      return false;
    })
    .sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();
      const aStarts = aName.startsWith(query) ? 0 : 1;
      const bStarts = bName.startsWith(query) ? 0 : 1;
      if (aStarts !== bStarts) return aStarts - bStarts;
      const aInName = aName.includes(query) ? 0 : 1;
      const bInName = bName.includes(query) ? 0 : 1;
      if (aInName !== bInName) return aInName - bInName;
      return aName.localeCompare(bName);
    });

  return {
    categories: matchedCategories.slice(0, 6),
    algorithms: matchedAlgorithms.slice(0, 20),
  };
}
