import { Button, Card } from '@mircaz/ui-shared'
import { useState } from 'preact/hooks';

export function Home() {
    const features = [
        {
            title: 'Admin Console',
            description: 'Comprehensive admin panel for managing users, settings, and system configuration.',
            icon: '⚙️'
        },
        {
            title: 'POS System',
            description: 'Advanced point-of-sale system with inventory management and real-time reporting.',
            icon: '🛒'
        },
        {
            title: 'Analytics',
            description: 'Powerful analytics dashboard with real-time insights and custom reports.',
            icon: '📊'
        },
        {
            title: 'Scalable Architecture',
            description: 'Built to handle millions of users with micro-frontend architecture.',
            icon: '🚀'
        }
    ]

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Professional Business Solutions
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                        Large-scale, professional platform built with modern micro-frontend architecture.
                        Serving millions of visitors with shared components and optimized performance.
                    </p>
                    <div className="space-x-4">
                        <Button size="lg">Get Started</Button>
                        <Button variant="ghost" size="lg">Learn More</Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h2>
                        <p className="text-xl text-gray-600">Everything you need to run a successful enterprise</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature) => (
                            <Card key={feature.title} className="text-center hover:shadow-lg transition-shadow">
                                <div className="text-4xl mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-blue-600 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Ready to Scale Your Business?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Join thousands of companies using our business solutions
                    </p>
                    <Button variant="secondary" size="lg">
                        Start Free Trial
                    </Button>
                </div>
            </section>
        </div>
    )
}