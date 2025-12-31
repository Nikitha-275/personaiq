import { Link, useLocation } from 'react-router-dom'

export default function Layout({ children }) {
    const location = useLocation()

    const isActive = (path) => location.pathname === path

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/segmentation', label: 'Segmentation' },
        { path: '/recommendations', label: 'Recommendations' },
        { path: '/content-generator', label: 'Content' },
        { path: '/query', label: 'Query' },
        { path: '/competitor-intelligence', label: 'Competitor' },
        { path: '/analytics', label: 'Analytics' },
    ]

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="bg-gradient-to-r from-dark-900 via-dark-800 to-dark-900 text-white shadow-2xl sticky top-0 z-50 backdrop-blur-lg">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex justify-between items-center">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <span className="text-2xl font-bold">P</span>
                            </div>
                            <span className="text-2xl font-bold gradient-text bg-gradient-to-r from-primary-400 to-indigo-400 bg-clip-text text-transparent">
                                PersonaIQ
                            </span>
                        </Link>

                        <nav className="flex space-x-1">
                            {navLinks.map(({ path, label }) => (
                                <Link
                                    key={path}
                                    to={path}
                                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive(path)
                                        ? 'bg-primary-600 text-white shadow-lg'
                                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {label}
                                </Link>
                            ))}
                        </nav>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-white/50 backdrop-blur-sm border-t border-gray-200 py-6 mt-12">
                <div className="max-w-7xl mx-auto px-6 text-center text-gray-600">
                    <p className="text-sm">
                        © 2025 PersonaIQ - AI-Powered Marketing Intelligence
                    </p>
                </div>
            </footer>
        </div>
    )
}
