import { useState } from "react";

export default function SharingStateBetweenComponents() {
  const [activeIndex, setActiveIndex] = useState(0);

  const panels = [
    {
      title: "About",
      content:
        "With a population of about 2 million, Almaty is Kazakhstan's largest city. From 1929 to 1997, it was its capital city.",
    },
    {
      title: "Etymology",
      content: (
        <>
          The name comes from{" "}
          <span
            lang="kk-KZ"
            className="font-bold text-purple-600 dark:text-purple-400"
          >
            алма
          </span>
          , the Kazakh word for "apple" and is often translated as "full of
          apples". In fact, the region surrounding Almaty is thought to be the
          ancestral home of the apple, and the wild{" "}
          <i lang="la" className="italic text-blue-600 dark:text-blue-400">
            Malus sieversii
          </i>{" "}
          is considered a likely candidate for the ancestor of the modern
          domestic apple.
        </>
      ),
    },
  ];

  return (
    <div className="min-h-[calc(100vh-40px)] flex items-center justify-center p-5 flex-col">
      <h3 className="text-2xl font-bold text-green-800  mb-4">
        Sharing State Between Components
      </h3>
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 md:p-8 max-w-2xl w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🇰🇿</span>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                Almaty, Kazakhstan
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Shared State Accordion Demo
              </p>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="text-right">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Panel {activeIndex + 1} active
              </div>
            </div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="mb-8 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg
                className="w-5 h-5 text-blue-600 dark:text-blue-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <p className="font-medium text-blue-800 dark:text-blue-300 mb-1">
                🔗 Shared State Pattern
              </p>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                <code className="bg-blue-100 dark:bg-blue-900 px-1.5 py-0.5 rounded text-xs">
                  activeIndex
                </code>
                state is lifted to parent and shared between Panels. Only one
                can be active at a time!
              </p>
            </div>
          </div>
        </div>

        {/* Active Panel Indicator */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div
                  className={`h-2 w-2 rounded-full ${activeIndex === 0 ? "bg-green-500 animate-pulse" : "bg-gray-300 dark:bg-gray-600"}`}
                ></div>
                <span
                  className={`font-medium ${activeIndex === 0 ? "text-green-600 dark:text-green-400" : "text-gray-500 dark:text-gray-400"}`}
                >
                  About
                </span>
              </div>
              <div className="h-4 w-px bg-gray-300 dark:bg-gray-700"></div>
              <div className="flex items-center gap-1">
                <div
                  className={`h-2 w-2 rounded-full ${activeIndex === 1 ? "bg-green-500 animate-pulse" : "bg-gray-300 dark:bg-gray-600"}`}
                ></div>
                <span
                  className={`font-medium ${activeIndex === 1 ? "text-green-600 dark:text-green-400" : "text-gray-500 dark:text-gray-400"}`}
                >
                  Etymology
                </span>
              </div>
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">
                activeIndex: {activeIndex}
              </code>
            </div>
          </div>
        </div>

        {/* Accordion Panels */}
        <div className="space-y-4">
          {panels.map((panel, index) => (
            <Panel
              key={index}
              title={panel.title}
              isActive={activeIndex === index}
              onShow={() => setActiveIndex(index)}
              index={index}
            >
              {panel.content}
            </Panel>
          ))}
        </div>

        {/* State Visualization */}
        <div className="mt-8 p-5 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
            State Flow Visualization
          </h3>
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 bg-blue-500 rounded-md flex items-center justify-center">
                <span className="text-white text-xs">1</span>
              </div>
              <span>
                Parent (Accordion) holds{" "}
                <code className="bg-gray-100 dark:bg-gray-900 px-1.5 py-0.5 rounded text-xs">
                  activeIndex
                </code>{" "}
                state
              </span>
            </div>
            <div className="flex items-center gap-2 ml-6">
              <div className="h-4 w-4 border-2 border-blue-500 rounded-md flex items-center justify-center">
                <span className="text-blue-500 text-xs">→</span>
              </div>
              <span>
                State passed down as{" "}
                <code className="bg-gray-100 dark:bg-gray-900 px-1.5 py-0.5 rounded text-xs">
                  isActive
                </code>{" "}
                prop
              </span>
            </div>
            <div className="flex items-center gap-2 ml-6">
              <div className="h-4 w-4 border-2 border-green-500 rounded-md flex items-center justify-center">
                <span className="text-green-500 text-xs">↑</span>
              </div>
              <span>
                Child calls{" "}
                <code className="bg-gray-100 dark:bg-gray-900 px-1.5 py-0.5 rounded text-xs">
                  onShow
                </code>{" "}
                to update parent state
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({ title, children, isActive, onShow, index }) {
  return (
    <section
      className={`
      border-2 rounded-xl overflow-hidden transition-all duration-300
      ${
        isActive
          ? "border-blue-400 dark:border-blue-600 shadow-xl"
          : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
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
      >
        <div className="flex items-center gap-4">
          <div
            className={`
            h-10 w-10 rounded-lg flex items-center justify-center text-lg font-bold transition-all
            ${
              isActive
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white scale-110"
                : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
            }
          `}
          >
            {index + 1}
          </div>
          <h3 className="text-lg md:text-xl font-semibold text-gray-800 dark:text-white">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          {isActive ? (
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 text-sm font-medium rounded-full">
                Active
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  // Find next index or stay same
                  const nextIndex = index === 0 ? 1 : 0;
                  onShow();
                }}
                className="px-3 py-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              >
                Switch
              </button>
            </div>
          ) : (
            <button
              onClick={onShow}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Show Details
            </button>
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

          {/* Panel Footer */}
          <div className="mt-6 pt-5 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Connected to shared state</span>
              </div>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Panel {index + 1} • Controlled by parent
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
