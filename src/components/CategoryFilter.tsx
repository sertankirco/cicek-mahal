import { Search, X } from 'lucide-react';
import type { CategoryOption } from '../types/store';

interface CategoryFilterProps {
  categories: CategoryOption[];
  categoryCounts: Record<CategoryOption['id'], number>;
  selectedCategory: CategoryOption['id'];
  onSelect: (categoryId: CategoryOption['id']) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  totalResults: number;
}

export function CategoryFilter({
  categories,
  categoryCounts,
  selectedCategory,
  onSelect,
  searchQuery,
  onSearchChange,
  totalResults,
}: CategoryFilterProps) {
  const activeOption = categories.find((c) => c.id === selectedCategory);

  return (
    <div className="mb-7 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1F241F] sm:text-4xl">
            Çiçek Mahal Koleksiyonu
          </h2>
          {activeOption && (
            <p className="mt-1 text-sm text-[#5E645E]">{activeOption.description}</p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7E847E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Bitki, bonsai veya teraryum ara..."
              aria-label="Ürünlerde ara"
              className="w-full rounded-full border border-[#E2DBD0] bg-white py-2 pr-8 pl-9 text-xs text-[#1F241F] placeholder:text-[#8A908A] outline-none transition-colors focus:border-[#234233] sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Aramayı temizle"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[#7E847E] hover:bg-[#F3EFE8] hover:text-[#1F241F]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
          <span className="hidden shrink-0 text-xs font-medium text-[#6B706B] md:inline">
            {totalResults} tasarım
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Ürün kategorileri"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        {categories.map((category) => {
          const isActive = category.id === selectedCategory;
          const count = categoryCounts[category.id] ?? 0;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(category.id)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#234233] text-[#FAF8F5] shadow-xs'
                  : 'border border-[#E2DBD0] bg-white text-[#414741] hover:border-[#234233]/40 hover:text-[#1F241F]'
              }`}
            >
              <span>{category.label}</span>
              <span
                className={`tabular-nums rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-[#F3EFE8] text-[#5E645E]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
