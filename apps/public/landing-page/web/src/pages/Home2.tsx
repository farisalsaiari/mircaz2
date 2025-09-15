
import { h, Fragment } from 'preact';

import { Button, Card, LoadingSpinner, useLocalStorage, formatDate } from '@mircaz/ui-shared';
import { useState } from 'preact/hooks';

interface HomeProps {
    path?: string;
}

export function Home2({ path }: HomeProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [count, setCount] = useLocalStorage('admin-count', 0);

    const handleLoadingDemo = () => {
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 3000);
    };

    const currentDate = formatDate(new Date());

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Admin Console Dashboard
                    </h1>
                    <p className="text-lg text-gray-600">
                        Manage your platform with powerful admin tools
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card shadow="lg">
                        <h3 className="text-lg font-semibold mb-2">User Management</h3>
                        <p className="text-gray-600 mb-4">Manage user accounts and permissions</p>
                        <Button size="sm" variant="primary" type="button">View Users</Button>
                    </Card>

                    <Card shadow="lg">
                        <h3 className="text-lg font-semibold mb-2">System Settings</h3>
                        <p className="text-gray-600 mb-4">Configure platform settings</p>
                        <Button size="sm" variant="secondary">Settings</Button>
                    </Card>

                    <Card shadow="lg">
                        <h3 className="text-lg font-semibold mb-2">Analytics</h3>
                        <p className="text-gray-600 mb-4">View platform analytics and reports</p>
                        <Button size="sm" variant="ghost">View Reports</Button>
                    </Card>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                    <div className="flex flex-wrap gap-4">
                        <Button variant="primary" onClick={() => alert('Creating new user...')}>
                            Create User
                        </Button>
                        <Button variant="secondary" onClick={handleLoadingDemo}>
                            {isLoading ? 'Loading...' : 'Generate Report'}
                        </Button>
                        <Button variant="ghost" onClick={() => setCount(count + 1)}>
                            {`Actions: ${count}`}
                        </Button>
                    </div>

                    {isLoading && (
                        <div className="mt-6">
                            <LoadingSpinner size="lg" />
                            <p className="text-center mt-2 text-gray-600">Generating report...</p>
                        </div>
                    )}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800">
                        📅 Current date: <strong>{currentDate}</strong>
                    </p>
                    <p className="text-sm text-blue-700 mt-1">
                        🔧 Actions performed: <strong>{count}</strong>
                    </p>
                </div>
            </div>
        </div>
    );
}
