export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      title: 'Marketing Director',
      company: 'Tech Startup',
      image: '👩‍💼',
      quote: 'LinkedAI has transformed how I manage my LinkedIn presence. I went from posting once a month to daily content, and my network grew by 300% in 3 months.',
      rating: 5,
    },
    {
      name: 'Michael Rodriguez',
      title: 'Business Coach',
      company: 'Success Academy',
      image: '👨‍💼',
      quote: 'The AI content suggestions are incredibly relevant to my industry. I save 5+ hours per week and my engagement is through the roof.',
      rating: 5,
    },
    {
      name: 'Emily Watson',
      title: 'Founder & CEO',
      company: 'Digital Agency',
      image: '👩‍🔬',
      quote: 'Finally, a tool that understands LinkedIn. The scheduling feature is a game-changer for managing multiple accounts.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Loved by Professionals
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join thousands of creators, entrepreneurs, and marketers growing their LinkedIn presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-cyan-500 transition-all duration-300 hover:shadow-lg"
            >
              {/* Quote icon */}
              <div className="text-4xl text-blue-500/20 mb-4">&ldquo;</div>

              {/* Quote */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                {testimonial.quote}
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="text-4xl">{testimonial.image}</div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8">
          <div className="text-center text-white">
            <div className="text-4xl font-bold">10K+</div>
            <p className="text-blue-100">Active Users</p>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold">2M+</div>
            <p className="text-blue-100">Posts Published</p>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold">50M+</div>
            <p className="text-blue-100">Total Engagements</p>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold">4.9★</div>
            <p className="text-blue-100">User Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
