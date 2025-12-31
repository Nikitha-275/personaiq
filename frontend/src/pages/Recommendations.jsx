import { useState } from 'react'
import axios from 'axios'

export default function Recommendations() {
    const [userId, setUserId] = useState('')
    const [recommendations, setRecommendations] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const response = await axios.post('/api/recommendations',
                new URLSearchParams({ user_id: userId })
            )
            setRecommendations(response.data.recommended_products)
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to get recommendations')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center">
                <h1 className="text-4xl font-bold gradient-text mb-3">Product Recommendations</h1>
                <p className="text-gray-600">Get personalized product suggestions based on user history</p>
            </div>

            {/* Input Form */}
            <div className="card max-w-md mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            User ID
                        </label>
                        <input
                            type="number"
                            value={userId}
                            onChange={(e) => setUserId(e.target.value)}
                            placeholder="Enter user ID (e.g., 1)"
                            className="input-field"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full disabled:opacity-50"
                    >
                        {loading ? 'Loading...' : 'Get Recommendations'}
                    </button>
                </form>

                {error && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                        {error}
                    </div>
                )}
            </div>

            {/* Recommendations Grid */}
            {recommendations && (
                <div className="grid md:grid-cols-3 gap-6">
                    {recommendations.map((product) => (
                        <div key={product.id} className="card group">
                            <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-indigo-100 rounded-xl mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                                {product.category === 'Electronics' ? '💻' : product.category === 'Fashion' ? '👔' : '🏠'}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                            <p className="text-gray-600 mb-3 capitalize">Category: {product.category}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-2xl font-bold text-primary-600">${product.price}</span>
                                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                                    View
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
