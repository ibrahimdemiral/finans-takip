import { getCategoryById } from '../data/dummyData';

export default function CategoryBadge({ categoryId }) {
  const cat = getCategoryById(categoryId);
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium shrink-0"
      style={{
        backgroundColor: cat.color + '18',
        color: cat.color,
        border: `1px solid ${cat.color}30`,
      }}
    >
      {cat.label}
    </span>
  );
}
