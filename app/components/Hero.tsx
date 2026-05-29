export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-950 dark:to-blue-950">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center animate-fade-in-up">
          <div className="inline-block mb-4 px-4 py-2 rounded-full bg-blue-100/50 dark:bg-blue-900/30 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50">
            <span className="text-sm font-semibold gradient-text">✨ AI-Powered LinkedIn Growth</span>
          </div>

          <h1 className="mt-8 text-5xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="block text-gray-900 dark:text-white">Automate Your</span>
            <span className="block gradient-text">LinkedIn Presence</span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Let AI write, schedule, and publish engaging content on LinkedIn while you focus on what matters. Grow your network and establish thought leadership effortlessly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg flex items-center justify-center gap-2 transition transform hover:scale-105">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.29 20v-7.21H5.5V9.25h2.79V7.02c0-2.7 1.65-4.18 4.07-4.18 1.16 0 2.15.09 2.44.13v2.83h-1.68c-1.31 0-1.56.62-1.56 1.53v2.01h3.1l-4.04 3.54V20H8.29z"/>
              </svg>
              Connect to LinkedIn
            </button>
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/40 transition transform hover:scale-105">
              Start Free Trial
            </button>
            <button className="px-8 py-4 rounded-full border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white font-semibold text-lg hover:bg-gray-100 dark:hover:bg-gray-900 transition">
              Watch Demo
            </button>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">
            No credit card required. 14-day free trial for all features.
          </p>
        </div>

        {/* Mock Dashboard Image */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-3xl opacity-20"></div>
          <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-1">
            <div className="bg-gray-950 rounded-xl p-6 md:p-10">
              <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
                <svg className="w-20 h-20 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM4 9h12m-5-3v4"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
