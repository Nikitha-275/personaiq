import { useState } from 'react'
import axios from 'axios'

export default function CompetitorIntelligence() {
    const [formData, setFormData] = useState({
        product_name: '',
        product_category: '',
        product_features: '',
        target_audience: ''
    })
    const [analysis, setAnalysis] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const response = await axios.post('/api/competitor-intelligence',
                new URLSearchParams({
                    product_name: formData.product_name,
                    product_category: formData.product_category,
                    product_features: formData.product_features,
                    target_audience: formData.target_audience
                })
            )
            setAnalysis(response.data)
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to analyze competitors')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center">
                <h1 className="text-4xl font-bold gradient-text mb-3">Competitor Intelligence</h1>
                <p className="text-gray-600">AI-powered competitive analysis with automatic competitor research</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Form */}
                <div className="card">
                    <h2 className="text-2xl font-bold mb-6">Your Product Details</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name</label>
                            <input
                                type="text"
                                value={formData.product_name}
                                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                                className="input-field"
                                placeholder="e.g., SmartWatch Pro"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Product Category
                                <span className="text-xs text-gray-500 ml-2">(AI will research competitors)</span>
                            </label>
                            <input
                                type="text"
                                value={formData.product_category}
                                onChange={(e) => setFormData({ ...formData, product_category: e.target.value })}
                                className="input-field"
                                placeholder="e.g., smartwatches, laptops, fitness trackers"
                                required
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                💡 Examples: "smartwatches", "wireless earbuds", "project management software"
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Your Product Features</label>
                            <textarea
                                value={formData.product_features}
                                onChange={(e) => setFormData({ ...formData, product_features: e.target.value })}
                                className="input-field"
                                rows="3"
                                placeholder="e.g., Heart rate monitoring, GPS tracking, 7-day battery, calendar sync"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Target Audience</label>
                            <input
                                type="text"
                                value={formData.target_audience}
                                onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
                                className="input-field"
                                placeholder="e.g., Busy professionals aged 30-45"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full disabled:opacity-50"
                        >
                            {loading ? 'AI is researching competitors...' : '🔍 Analyze Market'}
                        </button>
                    </form>

                    {error && (
                        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                            {error}
                        </div>
                    )}
                </div>

                {/* Analysis Results */}
                <div className="space-y-6">
                    {analysis ? (
                        <>
                            {/* AI-Found Competitors */}
                            {analysis.competitors_found && analysis.competitors_found.length > 0 && (
                                <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
                                    <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                                        <span className="text-2xl mr-2">🤖</span>
                                        AI-Researched Competitors
                                    </h3>
                                    <div className="space-y-2">
                                        {analysis.competitors_found.map((comp, idx) => (
                                            <div key={idx} className="bg-white p-3 rounded-lg border border-blue-200">
                                                <p className="font-semibold text-gray-800">{comp.name}</p>
                                                <p className="text-sm text-gray-600 mt-1">{comp.features}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Competitive Analysis */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                                    <span className="text-2xl mr-2">🔍</span>
                                    Competitive Analysis
                                </h3>
                                <p className="text-gray-700 leading-relaxed">{analysis.competitive_analysis}</p>
                            </div>

                            {/* Market Gaps */}
                            {analysis.market_gaps && analysis.market_gaps.length > 0 && (
                                <div className="card">
                                    <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                                        <span className="text-2xl mr-2">💡</span>
                                        Market Gaps
                                    </h3>
                                    <ul className="space-y-2">
                                        {analysis.market_gaps.map((gap, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <span className="text-primary-600 mr-2">•</span>
                                                <span className="text-gray-700">{gap}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Positioning Suggestion */}
                            <div className="card bg-gradient-to-br from-primary-50 to-indigo-50 border-2 border-primary-200">
                                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                                    <span className="text-2xl mr-2">🎯</span>
                                    Recommended Positioning
                                </h3>
                                <p className="text-gray-800 font-semibold text-lg leading-relaxed">
                                    {analysis.positioning_suggestion}
                                </p>
                            </div>

                            {/* Messaging Samples */}
                            {analysis.messaging_samples && analysis.messaging_samples.length > 0 && (
                                <div className="card">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                                        <span className="text-2xl mr-2">✨</span>
                                        Messaging Samples
                                    </h3>
                                    <div className="space-y-3">
                                        {analysis.messaging_samples.map((message, idx) => (
                                            <div key={idx} className="bg-gradient-to-r from-gray-50 to-blue-50 p-4 rounded-lg border border-gray-200">
                                                <p className="text-gray-700 italic">"{message}"</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Differentiation Strategy */}
                            <div className="card">
                                <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center">
                                    <span className="text-2xl mr-2">🚀</span>
                                    Differentiation Strategy
                                </h3>
                                <p className="text-gray-700 leading-relaxed">{analysis.differentiation_strategy}</p>
                            </div>
                        </>
                    ) : (
                        <div className="card h-full flex items-center justify-center min-h-[400px]">
                            <div className="text-center text-gray-400">
                                <div className="text-6xl mb-4">🤖</div>
                                <p className="text-lg font-semibold mb-2">AI-Powered Competitor Research</p>
                                <p className="text-sm">Enter your product category and let AI find your competitors automatically</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
