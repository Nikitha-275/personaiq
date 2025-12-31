import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Segmentation from './pages/Segmentation'
import Recommendations from './pages/Recommendations'
import ContentGenerator from './pages/ContentGenerator'
import Query from './pages/Query'
import Analytics from './pages/Analytics'
import CompetitorIntelligence from './pages/CompetitorIntelligence'

function App() {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/segmentation" element={<Segmentation />} />
                <Route path="/recommendations" element={<Recommendations />} />
                <Route path="/content-generator" element={<ContentGenerator />} />
                <Route path="/query" element={<Query />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/competitor-intelligence" element={<CompetitorIntelligence />} />
            </Routes>
        </Layout>
    )
}

export default App
