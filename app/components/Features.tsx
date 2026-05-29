export default function Features() {
  type Feature = {
    icon: string;
    title: string;
    description: string;
    href?: string;
  };

  const features: Feature[] = [
    {
      icon: '🎨',
      title: 'AI Studio',
      description: 'Create, edit, and perfect your LinkedIn content in our intelligent AI Studio. Real-time preview and suggestions included.',
      href: '#ai-studio',
    },
    {
      icon: '🤖',
      title: 'AI Content Generation',
      description: 'Generate engaging, professional LinkedIn posts powered by advanced AI. Customize tone and style to match your voice.',
    },
    {
      icon: '📅',
      title: 'Smart Scheduling',
      description: 'Schedule posts at optimal times for maximum engagement. Post to multiple accounts from a single dashboard.',
    },
    {
      icon: '📊',
      title: 'Analytics & Insights',
      description: 'Track engagement metrics, analyze performance, and optimize your content strategy with detailed reports.',
    },
    {
      icon: '🔗',
      title: 'One-Click Publishing',
      description: 'Publish directly to LinkedIn without leaving the platform. Perfect formatting and auto-optimization included.',
    },
    {
      icon: '💡',
      title: 'Smart Suggestions',
      description: 'AI suggests trending topics and the best content ideas based on your industry and audience insights.',
    },
  ];

  return (
    <section id="features" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Powerful Features for Growth
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need to automate, schedule, and optimize your LinkedIn presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const cardClass =
              'group relative p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-cyan-500 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2';
            const cardContent = (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-cyan-500/5 rounded-2xl transition-all duration-300"></div>
                <div className="relative z-10">
                  <div className="text-4xl mb-3">{feature.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </>
            );

            return feature.href ? (
              <a key={index} href={feature.href} className={cardClass}>
                {cardContent}
              </a>
            ) : (
              <div key={index} className={cardClass}>
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
