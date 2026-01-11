export default function DockerGreeting() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-500 rounded-lg p-2">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Next.js Docker App</h1>
        </div>
        
        <div className="bg-gray-900 rounded-md p-6 font-mono text-sm">
          <code className="text-green-400">
            <span className="text-blue-400">This is</span>{" "}
            <span className="text-yellow-400">Hello!</span>{" "}
            <span className="text-blue-400">from</span>{" "}
            <span className="text-purple-400">Nextjs Docker App</span>
          </code>
        </div>
        
        <div className="mt-4 flex gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            Next.js
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
            Docker
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            React
          </span>
        </div>
      </div>
    </div>
  );
}