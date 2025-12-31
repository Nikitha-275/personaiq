import { useState } from 'react'
import axios from 'axios'

export default function Segmentation() {
    const [file, setFile] = useState(null)
    const [clusters, setClusters] = useState(3)
    const [results, setResults] = useState(null)
    const [insights, setInsights] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!file) {
            setError('Please select a file')
            return
        }

        setLoading(true)
        setError(null)

        const formData = new FormData()
        formData.append('file', file)
        formData.append('clusters', clusters)

        try {
            const response = await axios.post('/api/segmentation', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })

            if (response.data.error) {
                setError(response.data.error)
            } else {
                setResults(response.data.records)
                setInsights(response.data.insights)
            }
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to process segmentation')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center">
                <h1 className="text-4xl font-bold gradient-text mb-3">Customer Segmentation</h1>
                <p className="text-gray-600">Upload customer data to discover AI-powered segments</p>
            </div>

            {/* Upload Form */}
            <div className="card max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Upload CSV File
                        </label>
                        <input
                            type="file"
                            accept=".csv"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Number of Clusters: {clusters}
                        </label>
                        <input
                            type="range"
                            min="2"
                            max="5"
                            value={clusters}
                            onChange={(e) => setClusters(Number(e.target.value))}
                            className="w-full"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Processing...' : 'Analyze Segments'}
                    </button>
                </form>

                {error && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                        {error}
                    </div>
                )}
            </div>

            {/* Insights */}
            {insights && (
                <div className="grid md:grid-cols-3 gap-6">
                    {insights.map((insight) => (
                        <div key={insight.id} className="card">
                            <h3 className="text-xl font-bold text-gray-800 mb-3">
                                Segment: {insight.label}
                            </h3>
                            <div className="space-y-2 text-sm">
                                {Object.entries(insight.stats).map(([key, value]) => (
                                    <div key={key} className="flex justify-between">
                                        <span className="text-gray-600 capitalize">{key.replace('_', ' ')}:</span>
                                        <span className="font-semibold">{typeof value === 'number' ? value.toFixed(2) : value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Results Table */}
            {results && (
                <div className="card overflow-x-auto">
                    <h2 className="text-2xl font-bold mb-4">Segmentation Results</h2>
                    <table className="w-full">
                        <thead>
                            <tr className="border-b-2 border-gray-200">
                                {Object.keys(results[0]).map((key) => (
                                    <th key={key} className="px-4 py-3 text-left font-semibold text-gray-700 capitalize">
                                        {key.replace('_', ' ')}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {results.slice(0, 50).map((row, idx) => (
                                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                                    {Object.values(row).map((value, i) => (
                                        <td key={i} className="px-4 py-3 text-gray-600">
                                            {typeof value === 'number' ? value.toFixed(2) : value}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {results.length > 50 && (
                        <p className="text-sm text-gray-500 mt-4">Showing first 50 of {results.length} records</p>
                    )}
                </div>
            )}
        </div>
    )
}
