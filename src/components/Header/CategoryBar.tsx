import { CATEGORIES } from '../../data/mockData';
import { 
  LayoutGrid, 
  Smartphone, 
  Shirt, 
  UserCheck, 
  Footprints, 
  Home, 
  Sparkles, 
  Watch, 
  Dumbbell 
} from 'lucide-react';

interface CategoryBarProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

const ICONS_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutGrid,
  Smartphone,
  Shirt,
  UserCheck,
  Footprints,
  Home,
  Sparkles,
  Watch,
  Dumbbell,
};

export function CategoryBar({ activeCategory, onSelectCategory }: CategoryBarProps) {
  return (
    <div id="category-bar" className="w-full bg-white border-b border-neutral-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none">
          {CATEGORIES.map((category) => {
            const IconComponent = ICONS_MAP[category.iconName] || LayoutGrid;
            const isSelected = activeCategory === category.id;

            return (
              <button
                key={category.id}
                id={`category-bar-item-${category.id}`}
                onClick={() => onSelectCategory(category.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-neutral-900 text-white shadow-sm ring-2 ring-neutral-900/10'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/80 hover:text-neutral-900'
                }`}
              >
                <IconComponent className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-400' : 'text-neutral-500'}`} />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
