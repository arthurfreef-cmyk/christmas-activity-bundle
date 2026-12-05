import { TreePine, Route, Search, Calculator, ScanSearch, PencilLine, Scissors, Dices, Map, BookOpen } from 'lucide-react';
const icons = { colouring: TreePine, maze: Route, words: Search, maths: Calculator, search: ScanSearch, drawing: PencilLine, craft: Scissors, games: Dices, hunt: Map, stories: BookOpen };
export function CategoryArt({ kind }: { kind: keyof typeof icons }) {
  const Icon = icons[kind];
  return <div className={`category-art art-${kind}`} aria-hidden="true"><span className="art-star one">✦</span><Icon strokeWidth={1.3} /><span className="art-star two">✧</span></div>;
}
