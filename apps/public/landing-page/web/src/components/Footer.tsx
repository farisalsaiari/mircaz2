import { h, Fragment } from 'preact';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="h-6 w-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded flex items-center justify-center mr-3">
                <div className="h-3 w-3 bg-white rounded flex items-center justify-center">
                  <div className="h-1 w-1 bg-blue-600 rounded-sm"></div>
                </div>
              </div>
              <h3 className="text-xl font-bold">Business Hub</h3>
            </div>
            <p className="text-gray-400 mb-4">
              Professional business management solutions serving millions of users worldwide.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Admin Console</a></li>
              <li><a href="#" className="hover:text-white transition-colors">POS System</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Business Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}