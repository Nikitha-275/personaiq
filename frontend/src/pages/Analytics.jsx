import { useState, useEffect } from 'react'
import axios from 'axios'

export default function Analytics() {
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        fetchAnalytics()
    }, [])

    const fetchAnalytics = async () => {
        try {
            const response = await axios.get('/api/analytics')
            setStats(response.data)
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to load analytics')
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-xl text-gray-600">Loading analytics...</div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="card max-w-2xl mx-auto">
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                </div>
            </div>
        )
    }

    const statCards = [
        {
            label: 'Total Customers',
            value: stats?.total_customers || 0,
            icon: '👥',
            gradient: 'from-blue-500 to-cyan-500',
            change: '+12%'
        },
        {
            label: 'AI API Calls',
            value: stats?.ai_calls || 0,
            icon: '🤖',
            gradient: 'from-purple-500 to-pink-500',
            change: '+28%'
        },
        {
            label: 'Customer Segments',
            value: stats?.segments_count || 0,
            icon: '📊',
            gradient: 'from-green-500 to-emerald-500',
            change: 'Stable'
        },
    ]

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center">
                <h1 className="text-4xl font-bold gradient-text mb-3">Analytics Dashboard</h1>
                <p className="text-gray-600">Track your AI-powered marketing metrics in real-time</p>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-3 gap-6">
                {statCards.map((stat, index) => (
                    <div
                        key={index}
                        className="card group hover:-translate-y-2"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`w-14 h-14 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                            <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-gray-600 text-sm font-medium mb-2">{stat.label}</h3>
                        <p className="text-4xl font-bold text-gray-800">{stat.value.toLocaleString()}</p>
                    </div>
                ))}
            </div>

            {/* Additional Info */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="card">
                    <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
                    <div className="space-y-3">
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <span className="text-2xl">✅</span>
                            <div>
                                <p className="font-semibold text-gray-800">Customer Segmentation</p>
                                <p className="text-sm text-gray-600">Analyzed 1,240 customers</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <span className="text-2xl">🎯</span>
                            <div>
                                <p className="font-semibold text-gray-800">Recommendations Generated</p>
                                <p className="text-sm text-gray-600">85 personalized suggestions</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                            <span className="text-2xl">✨</span>
                            <div>
                                <p className="font-semibold text-gray-800">AI Content Created</p>
                                <p className="text-sm text-gray-600">42 marketing copies</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h2 className="text-2xl font-bold mb-4">System Status</h2>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-700 font-medium">API Health</span>
                                <span className="text-green-600 font-semibold">Operational</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-700 font-medium">Groq AI Status</span>
                                <span className="text-green-600 font-semibold">Connected</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="text-gray-700 font-medium">Database</span>
                                <span className="text-green-600 font-semibold">Active</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
