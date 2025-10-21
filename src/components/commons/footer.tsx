export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand section */}
          <div className="col-span-2">
            <h3 className="text-xl font-bold mb-4">AI Document Q&A System</h3>
            <p className="text-gray-400 mb-4 max-w-md">
              Transform the way you interact with your documents using advanced
              AI technology. Get intelligent answers and insights from your
              content.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/upload"
                  className="hover:text-white transition-colors"
                >
                  Upload Documents
                </a>
              </li>
              <li>
                <a href="/chat" className="hover:text-white transition-colors">
                  Q&A Chat
                </a>
              </li>
              <li>
                <a
                  href="/analytics"
                  className="hover:text-white transition-colors"
                >
                  Analytics
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/help" className="hover:text-white transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 AI Document Q&A System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
