import { useState } from "react";

export default function SyncedInputs() {
  const [text, setText] = useState("");
  const [syncEnabled, setSyncEnabled] = useState(true);

  function handleChange(e) {
    setText(e.target.value);
  }

  const characterCount = text.length;
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <div className="min-h-[calc(100vh-40px)] flex items-center justify-center p-5">
      <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 md:p-8 max-w-2xl w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              Synced Inputs Demo
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
              Two inputs sharing the same state
            </p>
          </div>
          <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <span className="text-2xl">🔗</span>
          </div>
        </div>

        {/* Sync Control */}
        <div className="mb-8 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-blue-800 dark:text-blue-300 mb-1">
                Sync Status
              </p>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                Both inputs are connected to the same state variable
              </p>
            </div>
            <label className="inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={syncEnabled}
                onChange={(e) => setSyncEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-gradient-to-r peer-checked:from-blue-500 peer-checked:to-purple-600"></div>
              <span className="ms-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                {syncEnabled ? "Synced" : "Independent"}
              </span>
            </label>
          </div>
        </div>

        {/* Inputs Container */}
        <div className="space-y-6 mb-8">
          <Input
            label="First Input"
            value={syncEnabled ? text : ""}
            onChange={handleChange}
            syncEnabled={syncEnabled}
            inputNumber={1}
          />

          <Input
            label="Second Input"
            value={syncEnabled ? text : ""}
            onChange={handleChange}
            syncEnabled={syncEnabled}
            inputNumber={2}
          />
        </div>

        {/* Stats */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Character Count
              </div>
              <div className="text-2xl font-bold text-gray-800 dark:text-white">
                {characterCount}
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Word Count
              </div>
              <div className="text-2xl font-bold text-gray-800 dark:text-white">
                {wordCount}
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Sync Status
              </div>
              <div className="text-2xl font-bold text-gray-800 dark:text-white">
                {syncEnabled ? "🔗 On" : "🔓 Off"}
              </div>
            </div>
          </div>
        </div>

        {/* State Visualization */}
        <div className="p-5 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            How State Sharing Works
          </h3>
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 bg-blue-500 rounded-md flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm font-bold">1</span>
              </div>
              <div>
                <span className="font-medium">Single State Variable:</span>
                <code className="ml-2 bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-xs">
                  const [text, setText] = useState("")
                </code>
              </div>
            </div>

            <div className="flex items-center gap-3 ml-4">
              <div className="h-6 w-6 border-2 border-green-500 rounded-md flex items-center justify-center flex-shrink-0">
                <span className="text-green-500 text-xs">↓</span>
              </div>
              <div>
                <span className="font-medium">Passed to Both Inputs:</span>
                <code className="ml-2 bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-xs">
                  value={text}
                </code>
              </div>
            </div>

            <div className="flex items-center gap-3 ml-8">
              <div className="h-6 w-6 border-2 border-purple-500 rounded-md flex items-center justify-center flex-shrink-0">
                <span className="text-purple-500 text-xs">↑</span>
              </div>
              <div>
                <span className="font-medium">Both Update Same State:</span>
                <code className="ml-2 bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-xs">
                  onChange={handleChange}
                </code>
              </div>
            </div>
          </div>
        </div>

        {/* Warning */}
        <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border-2 border-amber-200 dark:border-amber-800 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="h-6 w-6 bg-amber-100 dark:bg-amber-900/40 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg
                className="w-3 h-3 text-amber-600 dark:text-amber-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <p className="text-sm text-amber-700 dark:text-amber-400">
              <span className="font-medium">Note:</span> When sync is enabled,
              typing in either input will update both simultaneously. This
              demonstrates shared state between components.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, onChange, value, syncEnabled, inputNumber }) {
  return (
    <div
      className={`
      p-5 rounded-xl border-2 transition-all duration-300
      ${
        syncEnabled
          ? "border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 dark:from-blue-900/10 dark:to-indigo-900/10"
          : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
      }
    `}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`
            h-8 w-8 rounded-lg flex items-center justify-center text-sm font-bold
            ${
              syncEnabled
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
            }
          `}
          >
            {inputNumber}
          </div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
            {label}
          </label>
        </div>
        <div className="text-xs px-3 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
          {syncEnabled ? "🔗 Connected" : "🔓 Independent"}
        </div>
      </div>

      <input
        type="text"
        onChange={onChange}
        value={value}
        placeholder="Type here and watch both inputs sync..."
        className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 dark:focus:ring-blue-500/20 dark:focus:border-blue-500 dark:bg-gray-800 dark:text-white transition-all duration-300"
      />

      <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full ${syncEnabled ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}
          ></div>
          <span>
            {syncEnabled ? "Synced with other input" : "Independent mode"}
          </span>
        </div>
        <div>{value.length} characters</div>
      </div>
    </div>
  );
}
