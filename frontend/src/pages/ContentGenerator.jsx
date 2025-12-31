import { useState } from 'react'
import axios from 'axios'

export default function ContentGenerator() {
    const [formData, setFormData] = useState({
        product_name: '',
        platform: 'Instagram',
        tone: 'Exciting',
        target_audience: '',
        key_features: '',
        length: 'Medium'
    })
    const [generatedCopy, setGeneratedCopy] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [copied, setCopied] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const response = await axios.post('/api/content-generator',
                new URLSearchParams(formData)
            )
            setGeneratedCopy(response.data.generated_copy)
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to generate content')
        } finally {
            setLoading(false)
        }
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedCopy)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center">
                <h1 className="text-4xl font-bold gradient-text mb-3">AI Content Generator</h1>
                <p className="text-gray-600">Create compelling marketing copy with Groq-powered AI</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Input Form */}
                <div className="card">
                    <h2 className="text-2xl font-bold mb-6">Content Details</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name</label>
                            <input
                                type="text"
                                value={formData.product_name}
                                onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Platform</label>
                            <select
                                value={formData.platform}
                                onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                                className="input-field"
                            >
                                <option>Instagram</option>
                                <option>LinkedIn</option>
                                <option>Twitter</option>
                                <option>Facebook</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Tone</label>
                            <select
                                value={formData.tone}
                                onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
                                className="input-field"
                            >
                                <option>Exciting</option>
                                <option>Professional</option>
                                <option>Casual</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Target Audience</label>
                            <input
                                type="text"
                                value={formData.target_audience}
                                onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
                                placeholder="e.g., Young professionals, Tech enthusiasts"
                                className="input-field"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Key Features</label>
                            <textarea
                                value={formData.key_features}
                                onChange={(e) => setFormData({ ...formData, key_features: e.target.value })}
                                placeholder="e.g., Fast charging, Waterproof, AI-powered"
                                className="input-field"
                                rows="3"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Length</label>
                            <select
                                value={formData.length}
                                onChange={(e) => setFormData({ ...formData, length: e.target.value })}
                                className="input-field"
                            >
                                <option>Short</option>
                                <option>Medium</option>
                                <option>Long</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full disabled:opacity-50"
                        >
                            {loading ? 'Generating...' : 'Generate Content'}
                        </button>
                    </form>

                    {error && (
                        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                            {error}
                        </div>
                    )}
                </div>

                {/* Generated Content */}
                <div className="card">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold">Generated Copy</h2>
                        {generatedCopy && (
                            <button
                                onClick={handleCopy}
                                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                            >
                                {copied ? '✓ Copied!' : 'Copy'}
                            </button>
                        )}
                    </div>

                    {generatedCopy ? (
                        <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-xl border-2 border-primary-200 min-h-[300px]">
                            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{generatedCopy}</p>
                        </div>
                    ) : (
                        <div className="bg-gray-50 p-6 rounded-xl border-2 border-dashed border-gray-300 min-h-[300px] flex items-center justify-center">
                            <p className="text-gray-400 text-center">
                                Fill out the form and click "Generate Content" to see your AI-powered marketing copy here
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
