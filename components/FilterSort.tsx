export default function FilterSort({ setCategory, setSort }: any) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-200">
      
      {/* Category Filter */}
      <div className="relative w-full sm:w-48">
        <select
          onChange={e => setCategory(e.target.value)}
          className="w-full appearance-none bg-gray-50 border border-gray-300 text-gray-800 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">All Categories</option>
          <option value="fruits">🍎 Fruits</option>
          <option value="vegetables">🥕 Vegetables</option>
          <option value="dairy">🥛 Dairy</option>
        </select>

        {/* Dropdown Arrow */}
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
          ▼
        </span>
      </div>

      {/* Sort Filter */}
      <div className="relative w-full sm:w-48">
        <select
          onChange={e => setSort(e.target.value)}
          className="w-full appearance-none bg-gray-50 border border-gray-300 text-gray-800 px-4 py-2.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">Sort by Price</option>
          <option value="low">⬇ Low → High</option>
          <option value="high">⬆ High → Low</option>
        </select>

        {/* Dropdown Arrow */}
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
          ▼
        </span>
      </div>
    </div>
  );
}