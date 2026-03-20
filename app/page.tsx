export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-start p-10">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Clinical Decision Dashboard
        </h1>

        <label className="block text-gray-700 font-medium mb-2">
          Patient Clinical Summary
        </label>

        <textarea
          placeholder="Enter patient symptoms, history, vitals, or lab results..."
          className="w-full h-40 border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition">
          Analyze Case
        </button>

        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <p className="text-gray-600 text-sm">
            AI output will appear here...
          </p>
        </div>
      </div>
    </main>
  );
}