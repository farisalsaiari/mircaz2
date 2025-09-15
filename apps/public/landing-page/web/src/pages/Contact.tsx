import { Button, Card } from '@mircaz/ui-shared'
import { h, Fragment } from 'preact';

export function Contact() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h1>
          <p className="text-xl text-gray-600">
            Ready to transform your enterprise operations?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Form</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell us about your project..."
                />
              </div>
              <Button className="w-full">Send Message</Button>
            </form>
          </Card>

          <div className="space-y-6">
            <Card>
              <h3 className="font-semibold text-gray-900 mb-2">Enterprise Sales</h3>
              <p className="text-gray-600 mb-4">
                For enterprise solutions and custom implementations
              </p>
              <p className="text-sm text-gray-500">enterprise@platform.com</p>
            </Card>

            <Card>
              <h3 className="font-semibold text-gray-900 mb-2">Technical Support</h3>
              <p className="text-gray-600 mb-4">
                24/7 support for all enterprise customers
              </p>
              <p className="text-sm text-gray-500">support@platform.com</p>
            </Card>

            <Card>
              <h3 className="font-semibold text-gray-900 mb-2">Partnership</h3>
              <p className="text-gray-600 mb-4">
                Interested in partnering with us?
              </p>
              <p className="text-sm text-gray-500">partners@platform.com</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}