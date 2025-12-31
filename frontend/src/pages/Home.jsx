import { Link } from 'react-router-dom'

export default function Home() {
    const features = [
        {
            title: 'Customer Segmentation',
            description: 'Upload data and discover hidden customer groups with AI-powered clustering.',
            icon: '👥',
            link: '/segmentation',
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            title: 'Smart Recommendations',
            description: 'Get personalized product suggestions based on user profiles and behavior.',
            icon: '🎯',
            link: '/recommendations',
            gradient: 'from-purple-500 to-pink-500'
        },
        {
            title: 'AI Content Generator',
            description: 'Generate marketing copy instantly with advanced LLMs powered by Groq.',
            icon: '✨',
            link: '/content-generator',
            gradient: 'from-orange-500 to-red-500'
        },
        {
            title: 'Natural Language Query',
            description: 'Ask questions in plain English and get instant data insights.',
            icon: '💬',
            link: '/query',
            gradient: 'from-green-500 to-emerald-500'
        },
        {
            title: 'Analytics Dashboard',
            description: 'Track your AI-powered marketing metrics in real-time.',
            icon: '📊',
            link: '/analytics',
            gradient: 'from-indigo-500 to-blue-500'
        },
    ]

    return (
        <div className="space-y-12 animate-fade-in">
            {/* Hero Section */}
            <div className="text-center py-16 space-y-6">
                <h1 className="text-6xl font-extrabold">
                    <span className="gradient-text">Welcome to PersonaIQ</span>
                </h1>
                <p className="text-2xl text-gray-600 max-w-3xl mx-auto">
                    AI-Powered Marketing Intelligence for the Modern Age
                </p>
                <div className="flex justify-center gap-4 pt-6">
                    <Link to="/segmentation" className="btn-primary">
                        Get Started
                    </Link>
                    <Link to="/analytics" className="px-6 py-3 rounded-lg font-semibold border-2 border-primary-600 text-primary-600 hover:bg-primary-50 transition-all duration-300">
                        View Analytics
                    </Link>
                </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <Link
                        key={index}
                        to={feature.link}
                        className="card group hover:-translate-y-2 cursor-pointer"
                        style={{ animationDelay: `${index * 100}ms` }}
                    >
                        <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                            {feature.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800 mb-3">
                            {feature.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            {feature.description}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    )
}
