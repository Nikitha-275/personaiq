# PersonaIQ - AI Marketing Intelligence Platform

A modern marketing intelligence web application powered by AI, featuring customer segmentation, personalized recommendations, AI content generation, and natural language data querying.

## 🚀 Features

- **Customer Segmentation**: Upload CSV data and discover hidden customer groups using AI-powered clustering
- **Smart Recommendations**: Get personalized product suggestions based on user behavior
- **AI Content Generator**: Create compelling marketing copy with Groq-powered LLMs
- **Natural Language Query**: Ask questions in plain English and get instant SQL-based insights
- **Analytics Dashboard**: Track your AI-powered marketing metrics in real-time

## 🛠️ Tech Stack

### Frontend
- **React 18** with **Vite** for blazing-fast development
- **Tailwind CSS** for premium, responsive UI design
- **React Router** for client-side routing
- **Axios** for API communication

### Backend
- **FastAPI** for high-performance JSON APIs
- **Groq API** (Llama 3.3 70B) for AI content generation and NLP-to-SQL
- **scikit-learn** for customer segmentation (KMeans clustering)
- **SQLite** for in-memory data querying
- **Pandas** for data processing

## 📋 Prerequisites

- **Python 3.8+**
- **Node.js 18+** and **npm**
- **Groq API Key** (get one at https://console.groq.com)

## ⚙️ Setup Instructions

### 1. Clone and Navigate
```bash
cd c:/Users/91908/Desktop/InsightEdge
```

### 2. Backend Setup
```bash
# Install Python dependencies
pip install -r backend/requirements.txt

# Create .env file with your Groq API key
echo GROQ_API_KEY=your_api_key_here > .env
```

### 3. Frontend Setup

**IMPORTANT**: You need to install frontend dependencies first.

**Option A - Using the install script (Recommended)**:
```bash
install_frontend.bat
```

**Option B - Manual installation**:
```bash
cd frontend
npm install
cd ..
```

## 🚀 Running the Application

### Option 1: Using the Run Script (Easiest)
```bash
# Windows Batch
run_dev.bat

# OR PowerShell
.\run_dev.ps1
```

This will start both servers:
- **Backend API**: http://localhost:8000
- **Frontend**: http://localhost:5173

### Option 2: Manual Start (Two Terminals)

**Terminal 1 - Backend**:
```bash
python -m uvicorn backend.main:app --reload --port 8000
```

**Terminal 2 - Frontend**:
```bash
cd frontend
npm run dev
```

Then open http://localhost:5173 in your browser.

## 📁 Project Structure

```
InsightEdge/
├── backend/
│   ├── main.py              # FastAPI JSON API routes
│   ├── ml_service.py        # AI/ML logic (Groq, KMeans, etc.)
│   ├── database.py          # SQLAlchemy setup
│   ├── data/                # CSV data files
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/      # React components (Layout)
│   │   ├── pages/           # Page components (Home, Segmentation, etc.)
│   │   ├── App.jsx          # Main app with routing
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Global styles + Tailwind
│   ├── package.json         # npm dependencies
│   ├── vite.config.js       # Vite configuration
│   └── tailwind.config.js   # Tailwind theme
├── .env                     # Environment variables (GROQ_API_KEY)
├── run_dev.bat              # Windows run script
└── run_dev.ps1              # PowerShell run script
```

## 🧪 Testing Features

1. **Customer Segmentation**: Upload `backend/data/dummy_customers.csv`
2. **Recommendations**: Try user ID `1`, `2`, or `3`
3. **AI Content**: Fill in product details and generate marketing copy
4. **Natural Query**: Ask "Show me all customers" or "Who are high income customers?"
5. **Analytics**: View real-time dashboard metrics

## 🔑 API Endpoints

All endpoints are prefixed with `/api`:

- `GET /api/health` - Health check
- `POST /api/segmentation` - Customer segmentation
- `POST /api/recommendations` - Product recommendations
- `POST /api/content-generator` - AI content generation
- `POST /api/query` - Natural language query
- `GET /api/analytics` - Analytics data

## 🎨 Design Philosophy

The frontend features a **premium, modern design** with:
- Gradient backgrounds and glassmorphism effects
- Smooth animations and micro-interactions
- Responsive layouts for all screen sizes
- Accessible color palettes and typography

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.
