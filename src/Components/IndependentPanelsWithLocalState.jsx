import { useState } from "react";

export default function IndependentPanelsWithLocalState() {
  return (
    <div className="min-h-[calc(100vh-40px)] flex items-center justify-center p-5 flex-col gap-6">
      <h3 className="text-2xl font-bold text-red-800  mb-4">
        Independent Panels with Local State
      </h3>
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 md:p-8 max-w-4xl w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-2xl">🇰🇿</span>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              Almaty, Kazakhstan
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              The cultural capital of Kazakhstan
            </p>
          </div>
        </div>

        {/* Independent Panels */}
        <div className="space-y-4">
          <Panel title="About">
            With a population of about 2 million, Almaty is Kazakhstan's largest
            city. From 1929 to 1997, it was its capital city.
          </Panel>

          <Panel title="Etymology">
            The name comes from{" "}
            <span
              className="font-bold text-purple-600 dark:text-purple-400"
              lang="kk-KZ"
            >
              алма
            </span>
            , the Kazakh word for "apple" and is often translated as "full of
            apples". In fact, the region surrounding Almaty is thought to be the
            ancestral home of the apple, and the wild{" "}
            <i className="italic text-blue-600 dark:text-blue-400" lang="la">
              Malus sieversii
            </i>
            is considered a likely candidate for the ancestor of the modern
            domestic apple.
          </Panel>
        </div>

        {/* Info Panel */}
        <div className="mt-8 p-5 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border-2 border-amber-200 dark:border-amber-800 rounded-xl">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 bg-amber-100 dark:bg-amber-900/40 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg
                className="w-5 h-5 text-amber-600 dark:text-amber-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <p className="font-medium text-amber-800 dark:text-amber-300 mb-1">
                ⚠️ Independent Component State
              </p>
              <p className="text-sm text-amber-700 dark:text-amber-400">
                Each{" "}
                <code className="bg-amber-100 dark:bg-amber-900 px-1.5 py-0.5 rounded text-xs">
                  Panel
                </code>
                has its own{" "}
                <code className="bg-amber-100 dark:bg-amber-900 px-1.5 py-0.5 rounded text-xs">
                  isActive
                </code>
                state. They don't share state - you can open both independently!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children }) {
  const [isActive, setIsActive] = useState(false);

  return (
    <section
      className={`
      border-2 rounded-xl overflow-hidden transition-all duration-300
      ${
        isActive
          ? "border-blue-400 dark:border-blue-600 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20"
          : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600"
      }
    `}
    >
      {/* Panel Header */}
      <div
        className={`
          flex items-center justify-between p-5 cursor-pointer transition-colors duration-200
          ${
            isActive
              ? "bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30"
              : "bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-900"
          }
        `}
        onClick={() => setIsActive(!isActive)}
      >
        <div className="flex items-center gap-3">
          <div
            className={`
            h-10 w-10 rounded-lg flex items-center justify-center transition-colors
            ${
              isActive
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
            }
          `}
          >
            {isActive ? (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            )}
          </div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 dark:text-white">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          {isActive ? (
            <span className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 text-sm font-medium rounded-full">
              Expanded
            </span>
          ) : (
            <span className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-sm font-medium rounded-full">
              Collapsed
            </span>
          )}
        </div>
      </div>

      {/* Panel Content */}
      {isActive && (
        <div className="p-5 animate-fadeIn">
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {children}
            </p>
          </div>

          {/* Panel Actions */}
          <div className="mt-6 pt-5 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <button
              onClick={() => setIsActive(false)}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors duration-200"
            >
              Close Panel
            </button>
            <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Independent state</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
