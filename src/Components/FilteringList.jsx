import { useState } from "react";

function filterItems(items, query) {
  if (!query.trim()) return items;

  const lowerQuery = query.toLowerCase();
  return items.filter((item) => {
    const nameMatch = item.name.toLowerCase().includes(lowerQuery);
    const descriptionMatch = item.description
      .toLowerCase()
      .includes(lowerQuery);
    return nameMatch || descriptionMatch;
  });
}

export default function FilterableList() {
  const [query, setQuery] = useState("");

  const results = filterItems(foods, query);
  const matchCount = results.length;

  return (
    <div className="min-h-[calc(100vh-40px)] flex items-center justify-center p-5">
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 md:p-8 max-w-4xl w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🔍</span>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                Filterable Food List
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Search through global cuisine
              </p>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-800 dark:text-white">
                {matchCount}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Results
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar Section */}
        <div className="mb-8">
          <SearchBar query={query} onChange={setQuery} />

          {/* Quick Search Tips */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Try:
            </span>
            {["sushi", "dal", "pierogi", "kebab", "dim sum"].map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors"
              >
                {term}
              </button>
            ))}
            <button
              onClick={() => setQuery("")}
              className="px-3 py-1.5 text-sm bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6 p-4 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-2 border-emerald-200 dark:border-emerald-800 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-emerald-800 dark:text-emerald-300">
                {matchCount} {matchCount === 1 ? "item" : "items"} found
                {query && <span className="ml-2">for "{query}"</span>}
              </p>
              <p className="text-sm text-emerald-700 dark:text-emerald-400">
                {query
                  ? "Searching in name and description"
                  : "Showing all foods"}
              </p>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <span className="px-3 py-1.5 bg-white dark:bg-gray-800 rounded-lg">
                Total: {foods.length} foods
              </span>
            </div>
          </div>
        </div>

        {/* Results Table */}
        {results.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 mb-3">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-lg font-medium">
              No foods found matching "{query}"
            </p>
            <p className="text-gray-400 dark:text-gray-500 mt-1">
              Try a different search term or browse all foods
            </p>
          </div>
        ) : (
          <List items={results} />
        )}

        {/* Filtering Logic Info */}
        <div className="mt-8 p-5 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl">
          <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-300 mb-3">
            🎯 How Filtering Works
          </h3>
          <div className="text-sm text-blue-700 dark:text-blue-400 space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
              <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-xs flex-1">
                item.name.toLowerCase().includes(query.toLowerCase())
              </code>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
              <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-xs flex-1">
                item.description.toLowerCase().includes(query.toLowerCase())
              </code>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="h-6 w-6 bg-green-500 rounded-md flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
              <span>Returns items where name OR description matches</span>
            </div>
          </div>
        </div>

        {/* Performance Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              Search Speed
            </div>
            <div className="text-2xl font-bold text-gray-800 dark:text-white">
              Instant
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Client-side filtering
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-2 border-emerald-200 dark:border-emerald-800 rounded-xl">
            <div className="text-sm text-emerald-800 dark:text-emerald-300 mb-1">
              Match Rate
            </div>
            <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-400">
              {Math.round((matchCount / foods.length) * 100)}%
            </div>
            <div className="text-xs text-emerald-700 dark:text-emerald-500 mt-1">
              of foods matched
            </div>
          </div>

          <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-2 border-purple-200 dark:border-purple-800 rounded-xl">
            <div className="text-sm text-purple-800 dark:text-purple-300 mb-1">
              Query Length
            </div>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-400">
              {query.length}
            </div>
            <div className="text-xs text-purple-700 dark:text-purple-500 mt-1">
              characters typed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SearchBar({ query, onChange }) {
  function handleChange(e) {
    onChange(e.target.value);
  }

  return (
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg
          className="h-5 w-5 text-gray-400 group-focus-within:text-emerald-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search foods by name or description..."
        className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:ring-4 focus:ring-emerald-500/30 focus:border-emerald-500 dark:focus:ring-emerald-500/20 dark:focus:border-emerald-500 dark:bg-gray-800 dark:text-white text-lg transition-all duration-300"
      />
      {query && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

function List({ items }) {
  return (
    <div className="overflow-x-auto rounded-xl border-2 border-gray-200 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th
              scope="col"
              className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
            >
              <div className="flex items-center gap-2">
                <span>Food Name</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
                  />
                </svg>
              </div>
            </th>
            <th
              scope="col"
              className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
            >
              <div className="flex items-center gap-2">
                <span>Description</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
                  />
                </svg>
              </div>
            </th>
            <th
              scope="col"
              className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider"
            >
              Details
            </th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {items.map((food) => (
            <tr
              key={food.id}
              className="hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors duration-150"
            >
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">
                      {food.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-gray-800 dark:text-white">
                      {food.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      ID: {food.id}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-gray-700 dark:text-gray-300 max-w-md">
                  {food.description}
                </div>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  {food.description.split(" ").length} words
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="space-y-2">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Chars:</span>{" "}
                    {food.name.length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium">Category:</span>{" "}
                    {food.name === "Sushi"
                      ? "Japanese"
                      : food.name === "Dal"
                        ? "Indian"
                        : food.name === "Pierogi"
                          ? "Polish"
                          : food.name === "Shish kebab"
                            ? "Middle Eastern"
                            : "Chinese"}
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const foods = [
  {
    id: 0,
    name: "Sushi",
    description:
      "Sushi is a traditional Japanese dish of prepared vinegared rice, usually with some sugar and salt, accompanied by a variety of ingredients such as seafood, vegetables, and occasionally tropical fruits.",
  },
  {
    id: 1,
    name: "Dal",
    description:
      "Dal is a term used in the Indian subcontinent for dried, split pulses that do not require soaking before cooking. The most common way of preparing dal is in the form of a soup to which onions, tomatoes and various spices may be added.",
  },
  {
    id: 2,
    name: "Pierogi",
    description:
      "Pierogi are filled dumplings made by wrapping unleavened dough around a savoury or sweet filling and cooking in boiling water. They are often then pan-fried before serving.",
  },
  {
    id: 3,
    name: "Shish kebab",
    description:
      "Shish kebab is a popular meal of skewered and grilled cubes of meat. It can be found in Mediterranean cuisine and is similar to or synonymous with dishes called shashlik and kebap.",
  },
  {
    id: 4,
    name: "Dim sum",
    description:
      "Dim sum is a large range of small dishes that Cantonese people traditionally enjoy in restaurants for breakfast and lunch. The practice of having dim sum is called yum cha.",
  },
];
