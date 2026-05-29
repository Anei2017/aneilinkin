export default function CTA() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 dark:from-blue-900 dark:via-cyan-900 dark:to-blue-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Transform Your LinkedIn?
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Join thousands of professionals who are automating their LinkedIn content and seeing incredible results. Start your free 14-day trial today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <button className="px-8 py-4 rounded-full bg-white text-blue-600 font-semibold text-lg hover:bg-blue-50 transition transform hover:scale-105">
            Start Free Trial
          </button>
          <button className="px-8 py-4 rounded-full border-2 border-white text-white font-semibold text-lg hover:bg-white/10 transition">
            Schedule Demo
          </button>
        </div>

        <p className="text-blue-100 text-sm">
          No credit card required. Full access to all features. Cancel anytime.
        </p>
      </div>
    </section>
  );
}
