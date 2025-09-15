import { Card } from '@mircaz/ui-shared'
import { h, Fragment } from 'preact';

export function About() {
  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About Our Business Solutions</h1>
          <p className="text-xl text-gray-600">
            Built for scale, designed for performance
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              We're building the next generation of enterprise software that can handle millions of users
              while maintaining exceptional performance and developer experience. Our platform leverages
              modern micro-frontend architecture with shared dependencies to eliminate the common problems
              of large-scale applications.
            </p>
          </Card>

          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Architecture Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Shared Dependencies</h3>
                <p className="text-gray-600 text-sm">
                  Single source of truth for all dependencies, reducing bundle size by 90%
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Micro-Frontend</h3>
                <p className="text-gray-600 text-sm">
                  Independent apps that share common components and utilities
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Modern Stack</h3>
                <p className="text-gray-600 text-sm">
                  Preact, React Router, TailwindCSS, TypeScript, and Vite
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Performance First</h3>
                <p className="text-gray-600 text-sm">
                  Optimized for millions users with lazy loading and code splitting
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}