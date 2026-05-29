export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Connect Your Account',
      description: 'Securely link your LinkedIn profile in just 2 clicks. Your credentials are encrypted and never stored.',
    },
    {
      number: '02',
      title: 'Enter AI Studio',
      description: 'Access our powerful AI Studio where you can generate, edit, and refine content with real-time previews.',
    },
    {
      number: '03',
      title: 'Generate & Customize',
      description: 'AI writes engaging posts in seconds. Edit, refine, and adjust tone or style to match your voice perfectly.',
    },
    {
      number: '04',
      title: 'Schedule & Publish',
      description: 'Pick the perfect time to post or publish immediately. Watch engagement roll in with detailed analytics.',
    },
  ];

  return (
    <section id="how-it-works" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50 dark:from-black dark:to-blue-950/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Four simple steps to automate your LinkedIn content strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-6 h-1 bg-gradient-to-r from-blue-500 to-transparent"></div>
              )}

              <div className="relative h-full p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-blue-500 dark:hover:border-cyan-500 transition-all duration-300">
                {/* Step number */}
                <div className="inline-block mb-4 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 font-bold text-sm">
                  {step.number}
                </div>

                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Row */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <div className="text-3xl mb-2">⚡</div>
            <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">10x Faster</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Generate and publish posts 10x faster than manual writing.</p>
          </div>

          <div className="p-6 rounded-xl bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-800">
            <div className="text-3xl mb-2">🎯</div>
            <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Higher Engagement</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">AI-optimized content that resonates with your audience.</p>
          </div>

          <div className="p-6 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800">
            <div className="text-3xl mb-2">📈</div>
            <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">Grow Your Network</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Consistent posting leads to more connections and visibility.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
