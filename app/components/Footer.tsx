export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                AI
              </div>
              <span className="font-bold text-lg text-white">LinkedAI</span>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Automate your LinkedIn presence with AI-powered content creation and scheduling.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20v-7.21H5.5V9.25h2.79V7.02c0-2.7 1.65-4.18 4.07-4.18 1.16 0 2.15.09 2.44.13v2.83h-1.68c-1.31 0-1.56.62-1.56 1.53v2.01h3.1l-4.04 3.54V20H8.29z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.439-.103.25-.129.599-.129.948v5.418h-3.554s.05-8.746 0-9.637h3.554v1.364c.429-.662 1.196-1.608 2.902-1.608 2.12 0 3.71 1.386 3.71 4.365v5.516zM5.337 9.433c-1.144 0-1.915-.759-1.915-1.71 0-.951.77-1.71 1.915-1.71 1.144 0 1.915.759 1.915 1.71 0 .951-.77 1.71-1.915 1.71zm1.6 11.019H3.738V9.816h3.199v10.636zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className="hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 002.856-9.11v-1a9.95 9.95 0 01-2.734.807 4.992 4.992 0 002.19-2.08c-.951.564-2.005.974-3.127 1.195a4.991 4.991 0 00-8.506 4.55A14.977 14.977 0 012.946 3.129a4.993 4.993 0 001.546 6.659 4.988 4.988 0 01-2.264-.567v.063a4.992 4.992 0 003.997 4.888 4.996 4.996 0 01-2.212.085 4.993 4.993 0 004.665 3.468A10.01 10.01 0 010 19.54a14.977 14.977 0 008.162 2.392c9.794 0 15.13-8.12 15.13-15.13 0-.23-.005-.46-.015-.69A10.806 10.806 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white transition">Features</a></li>
              <li><a href="#ai-studio" className="hover:text-white transition">AI Studio</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">Security</a></li>
              <li><a href="#" className="hover:text-white transition">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition">API Docs</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Press</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition">GDPR</a></li>
              <li><a href="#" className="hover:text-white transition">Compliance</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>&copy; 2024 LinkedAI. All rights reserved.</p>
            <p>Made with ❤️ for LinkedIn professionals worldwide</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
