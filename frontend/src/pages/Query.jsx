import { useState } from 'react'
import axios from 'axios'

export default function Query() {
    const [query, setQuery] = useState('')
    const [sqlQuery, setSqlQuery] = useState(null)
    const [results, setResults] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const response = await axios.post('/api/query',
                new URLSearchParams({ query })
            )
            setSqlQuery(response.data.sql_query)
            setResults(response.data.results)
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to process query')
        } finally {
            setLoading(false)
        }
    }

    const exampleQueries = [
        "Show me all customers",
        "What are the top 5 products by purchase count?",
        "Who are the high income customers?",
        "Show me customers with spending score above 70"
    ]

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="text-center">
                <h1 className="text-4xl font-bold gradient-text mb-3">Natural Language Query</h1>
                <p className="text-gray-600">Ask questions in plain English and get instant data insights</p>
            </div>

            {/* Query Form */}
            <div className="card max-w-3xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Your Question
                        </label>
                        <textarea
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="e.g., Show me all customers with high spending scores"
                            className="input-field"
                            rows="3"
                            required
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <span className="text-sm text-gray-600">Try:</span>
                        {exampleQueries.map((example, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setQuery(example)}
                                className="text-sm px-3 py-1 bg-primary-50 text-primary-700 rounded-full hover:bg-primary-100 transition-colors"
                            >
                                {example}
                            </button>
                        ))}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full disabled:opacity-50"
                    >
                        {loading ? 'Processing...' : 'Run Query'}
                    </button>
                </form>

                {error && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                        {error}
                    </div>
                )}
            </div>

            {/* SQL Query Display */}
            {sqlQuery && (
                <div className="card max-w-3xl mx-auto">
                    <h2 className="text-xl font-bold mb-3">Generated SQL Query</h2>
                    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                        {sqlQuery}
                    </div>
                </div>
            )}

            {/* Results Table */}
            {results && results.length > 0 && (
                <div className="card overflow-x-auto">
                    <h2 className="text-2xl font-bold mb-4">Query Results ({results.length} rows)</h2>

                    {results[0].error ? (
                        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                            {results[0].error}
                        </div>
                    ) : (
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
                                {results.map((row, idx) => (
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
                    )}
                </div>
            )}
        </div>
    )
}
