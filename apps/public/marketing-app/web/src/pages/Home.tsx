
import { Button } from '@mircaz/ui-shared'

export function Home() {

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
                        <Button variant="primary" size="lg">Learn More</Button>
                    </div>
                </div>
            </section>
            {/* Features Section */}


            {/* CTA Section */}
        </div>
    )
}