export default function SearchBar({ value, onChange }: any) {
  return (
    <div className="relative w-full">
      
      {/* Search Icon */}
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        🔍
      </span>

      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search for fruits, vegetables, dairy..."
        className="w-full bg-white border border-gray-300 rounded-2xl pl-12 pr-4 py-3 text-gray-800
                   placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500
                   transition"
      />
    </div>
  );
}