from fastapi import FastAPI, Request, Depends, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
from dotenv import load_dotenv
from .database import engine, Base

load_dotenv() # Load environment variables from .env file
from .ml_service import perform_segmentation, get_recommendations, generate_marketing_copy, nlp_query_real_data, analyze_competitor_positioning

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="PersonaIQ API")

# Add CORS middleware to allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "message": "PersonaIQ API is running"}

# --- 1. Customer Segmentation Routes ---
@app.post("/api/segmentation")
async def segmentation_analysis(file: UploadFile = File(...), clusters: int = Form(3)):
    content = await file.read()
    results = perform_segmentation(content, n_clusters=clusters)
    
    if isinstance(results, dict) and "error" in results:
        return JSONResponse(
            status_code=400,
            content={"error": results["error"]}
        )
    
    return {
        "records": results["records"],
        "insights": results["insights"]
    }

# --- 2. Product Recommendation Routes ---
@app.post("/api/recommendations")
async def get_recs(user_id: int = Form(...)):
    recs = get_recommendations(user_id)
    return {"recommended_products": recs}

# --- 3. AI Content Generator Routes ---
@app.post("/api/content-generator")
async def generate_content(
    product_name: str = Form(...), 
    platform: str = Form(...), 
    tone: str = Form(...),
    target_audience: str = Form(...),
    key_features: str = Form(...),
    length: str = Form(...)
):
    copy = generate_marketing_copy(product_name, platform, tone, target_audience, key_features, length)
    return {"generated_copy": copy}

# --- 4. NLP Query Routes ---
@app.post("/api/query")
async def run_query(query: str = Form(...)):
    # Call the REAL AI Data Query function
    data = nlp_query_real_data(query)
    
    sql = data.get("sql", "")
    results = data.get("results", [])
    
    return {
        "sql_query": sql,
        "results": results
    }

# --- 6. Competitor Intelligence Routes ---
@app.post("/api/competitor-intelligence")
async def analyze_competitors(
    product_name: str = Form(...),
    product_features: str = Form(...),
    target_audience: str = Form(...),
    product_category: str = Form(...)  # Changed from competitor_data
):
    analysis = analyze_competitor_positioning(
        product_name, product_features, target_audience, product_category
    )
    return analysis

# --- 7. Analytics Routes ---
@app.get("/api/analytics")
async def analytics_view():
    # Mock stats
    stats = {
        "total_customers": 1240,
        "ai_calls": 85,
        "segments_count": 3
    }
    return stats

# Function to run the app
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
