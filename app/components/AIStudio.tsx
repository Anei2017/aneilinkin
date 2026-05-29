export default function AIStudio() {
  return (
    <section id="ai-studio" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block mb-4 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/50 border border-blue-200 dark:border-blue-700">
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">🎨 AI Studio</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Your AI-Powered Content Creation Hub
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              AI Studio is your all-in-one workspace for creating, editing, and perfecting LinkedIn content. Watch your ideas come to life with intelligent suggestions and real-time previews.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="text-3xl">✨</div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Smart Content Generation</h3>
                  <p className="text-gray-600 dark:text-gray-400">Generate multiple versions of your content and pick the best one</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-3xl">👁️</div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Real-Time Preview</h3>
                  <p className="text-gray-600 dark:text-gray-400">See exactly how your post will look on LinkedIn before publishing</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-3xl">💬</div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI Suggestions</h3>
                  <p className="text-gray-600 dark:text-gray-400">Get real-time suggestions to improve engagement and reach</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-3xl">🎯</div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Tone & Style Control</h3>
                  <p className="text-gray-600 dark:text-gray-400">Adjust tone, formality, and style to match your brand voice</p>
                </div>
              </div>
            </div>

            <a
              href="#pricing"
              className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/40 transition transform hover:scale-105"
            >
              Try AI Studio Free
            </a>
          </div>

          {/* Right Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-3xl opacity-20"></div>
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-1">
              <div className="bg-gray-950 rounded-xl p-8">
                {/* Mock Studio Interface */}
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  
                  <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                    <div className="h-2 bg-gray-700 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-700 rounded w-full"></div>
                    <div className="h-2 bg-gray-700 rounded w-5/6"></div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <div className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2 px-3 rounded text-center transition">
                      Generate
                    </div>
                    <div className="flex-1 bg-gray-700 hover:bg-gray-600 text-white text-sm font-semibold py-2 px-3 rounded text-center transition">
                      Edit
                    </div>
                  </div>

                  <div className="bg-gray-800 rounded-lg p-3 mt-4">
                    <p className="text-xs text-gray-400 mb-2">Preview</p>
                    <div className="h-24 bg-gray-700 rounded flex items-center justify-center">
                      <span className="text-gray-500 text-sm">Post Preview</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
