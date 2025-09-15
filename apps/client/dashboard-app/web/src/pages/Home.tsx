
import { Button } from '@mircaz/ui-shared'

export function Home() {


    // Mock data for dashboard cards
    const stats = [
        {
            title: 'Total Revenue',
            value: '$45,231.89',
            change: '+20.1%',
            icon: 'DollarSign',
            iconColor: 'text-green-500',
        },
        {
            title: 'Subscriptions',
            value: '+2350',
            change: '+180.1%',
            icon: 'Users',
            iconColor: 'text-blue-500',
        },
        {
            title: 'Sales',
            value: '+12,234',
            change: '+19%',
            icon: 'ShoppingBag',
            iconColor: 'text-purple-500',
        },
        {
            title: 'Active Now',
            value: '+573',
            change: '+201 since last hour',
            icon: 'BarChart3',
            iconColor: 'text-orange-500',
        },
    ];

    return (
        <div className="flex flex-col flex-1 overflow-hidden">
            <main className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
                    <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
                </div>

                <div className="space-x-4">
                    <Button size="lg">Get Started</Button>
                    <Button variant="primary" size="lg">Learn More</Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                                    <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                                    <p className="text-sm font-medium text-green-500 mt-1">{stat.change}</p>
                                </div>
                                <div className={`p-3 rounded-full bg-gray-100 ${stat.iconColor}`}>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Revenue Chart */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue Overview</h3>
                        <div className="h-64 flex items-center justify-center bg-gray-50 rounded border border-gray-200">
                            <p className="text-gray-500">Revenue Chart Placeholder</p>
                        </div>
                    </div>

                    {/* User Activity Chart */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">User Activity</h3>
                        <div className="h-64 flex items-center justify-center bg-gray-50 rounded border border-gray-200">
                            <p className="text-gray-500">User Activity Chart Placeholder</p>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="flex items-start p-3 border-b border-gray-100 last:border-0">
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                                    U
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-900">User {item} performed an action</p>
                                    <p className="text-sm text-gray-500">2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}