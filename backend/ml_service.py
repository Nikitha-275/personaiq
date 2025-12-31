import pandas as pd
import io
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import random

# --- 1. Customer Segmentation ---
def perform_segmentation(file_contents: bytes, n_clusters=3):
    """
    Reads CSV bytes, performs KMeans clustering, and returns data with segments.
    Expected CSV columns: 'annual_income', 'spending_score' (minimal demo).
    If columns missing, generates mock segmentation.
    """
    try:
        df = pd.read_csv(io.BytesIO(file_contents))
        
        # Select numerical columns for clustering (simplified for MVP)
        # We look for typical columns, or just use all numeric
        numeric_cols = df.select_dtypes(include=['float64', 'int64']).columns.tolist()
        
        # Drop ID-like columns if they exist to avoid clustering on IDs
        numeric_cols = [c for c in numeric_cols if 'id' not in c.lower()]
        
        if not numeric_cols:
            return {"error": "No numeric columns found for clustering."}

        # Preprocess
        X = df[numeric_cols].fillna(0)
        scaler = StandardScaler()
        X_scaled = scaler.fit_transform(X)

        # KMeans
        kmeans = KMeans(n_clusters=n_clusters, random_state=42)
        df['Segment'] = kmeans.fit_predict(X_scaled)
        
        # --- NEW: Generate Segment Summaries ---
        # Calculate mean values for each segment to understand what they represent
        summary_stats = df.groupby('Segment')[numeric_cols].mean()
        
        # Determine sort column: prefer spending_score, then annual_income
        sort_col = 'spending_score' if 'spending_score' in summary_stats.columns else ('annual_income' if 'annual_income' in summary_stats.columns else numeric_cols[0])
        
        summary_stats_sorted = summary_stats.sort_values(by=sort_col, ascending=True)
        ordered_indices = summary_stats_sorted.index.tolist()
        
        label_map = {}
        if n_clusters == 3:
            label_map[ordered_indices[0]] = "Low"
            label_map[ordered_indices[1]] = "Middle"
            label_map[ordered_indices[2]] = "High"
            
        segment_insights = []
        for segment_id in ordered_indices:
            row = summary_stats.loc[segment_id]
            
            if segment_id in label_map:
                full_description = label_map[segment_id]
            else:
                 # Fallback logic for non-3 clusters
                description_parts = []
                
                if 'annual_income' in row:
                    inc = row['annual_income']
                    if inc > 50: description_parts.append("High Income")
                    else: description_parts.append("Moderate/Low Income")
                    
                if 'spending_score' in row:
                    score = row['spending_score']
                    if score > 50: description_parts.append("High Spenders")
                    else: description_parts.append("Conservative Spenders")
                
                if not description_parts:
                    description_parts.append(f"Segment {segment_id}")
                    
                full_description = ", ".join(description_parts)
            
            segment_insights.append({
                "id": int(segment_id),
                "label": full_description,
                "stats": row.to_dict()
            })

        # Return stats + records
        return {
            "records": df.to_dict(orient='records'),
            "insights": segment_insights
        }
        
    except Exception as e:
        return {"error": str(e)}

# --- 2. Product Recommendations (Collaborative Filtering) ---
# Expanded Mock database of products with prices
PRODUCTS = [
    {"id": 1, "name": "Laptop Pro X", "category": "Electronics", "price": 1200},
    {"id": 2, "name": "Wireless Earbuds", "category": "Electronics", "price": 150},
    {"id": 3, "name": "Running Shoes", "category": "Fashion", "price": 80},
    {"id": 4, "name": "Coffee Maker", "category": "Home", "price": 100},
    {"id": 5, "name": "Smart Watch", "category": "Electronics", "price": 250},
    {"id": 6, "name": "Designer Jacket", "category": "Fashion", "price": 300},
    {"id": 7, "name": "Blender 3000", "category": "Home", "price": 60},
    {"id": 8, "name": "Gaming Monitor", "category": "Electronics", "price": 400},
    {"id": 9, "name": "Sneakers", "category": "Fashion", "price": 120},
]

def get_recommendations(user_id: int):
    """
    Recommends products based on user's past purchase history (Collaborative Filtering Proxy).
    If user has bought Electronics often, recommend more Electronics.
    """
    try:
        # Load user history
        # In production, this would be a database query
        history_df = pd.read_csv("backend/data/user_history.csv")
        
        # Filter for this user
        user_history = history_df[history_df['customer_id'] == user_id]
        
        if user_history.empty:
            # Cold start: Recommend top rated or random
            return random.sample(PRODUCTS, 3)
            
        # Calculate preference: simple frequency count of categories
        category_counts = user_history['product_category'].value_counts()
        print(f"User {user_id} preferences: {category_counts.to_dict()}")
        
        if category_counts.empty:
             return random.sample(PRODUCTS, 3)
             
        top_category = category_counts.idxmax()
        
        # Simple Logic: Recommend products in top_category that they haven't bought yet
        bought_product_ids = user_history['product_id'].tolist()
        
        recommendations = []
        for p in PRODUCTS:
            if p['category'] == top_category and p['id'] not in bought_product_ids:
                recommendations.append(p)
                
        # If we need more, fill with randoms
        if len(recommendations) < 3:
            remaining_needed = 3 - len(recommendations)
            other_products = [p for p in PRODUCTS if p['id'] not in bought_product_ids and p not in recommendations]
            recommendations.extend(random.sample(other_products, min(len(other_products), remaining_needed)))
            
        return recommendations[:3]
        
    except Exception as e:
        print(f"Error in recommendations: {e}")
        return random.sample(PRODUCTS, 3)

# --- 3. AI Content Generator (Real AI via Groq) ---
import os
from groq import Groq

def generate_marketing_copy(product_name, platform, tone, target_audience, key_features, length):
    """
    Tries to generate copy using Groq API.
    Falls back to dynamic templates if no API key is set.
    """
    api_key = os.getenv("GROQ_API_KEY") # User must set this env var
    
    if api_key:
        try:
            client = Groq(api_key=api_key)
            
            # Refine prompt based on length
            length_instruction = "Keep it concise (under 280 chars)" if length == "Short" else ("Write a standard social media post" if length == "Medium" else "Write a detailed, engaging blog-style post")
            
            # Customize instructions based on tone/platform
            if platform == "LinkedIn" or tone == "Professional":
                style_instruction = "Use professional formatting. Keep it strictly professional with minimal or no emojis. Focus on value and industry insights."
            else:
                style_instruction = "Use emojis and hashtags relevant to the audience to make it engaging."

            prompt = (
                f"Act as a professional marketing copywriter. Write a {tone.lower()} post for {platform}.\n"
                f"Product: {product_name}\n"
                f"Target Audience: {target_audience}\n"
                f"Key Features: {key_features}\n"
                f"Instructions: {length_instruction}. You MUST explicitly mention the key features. {style_instruction}"
            )
            
            response = client.chat.completions.create(
                model="llama-3.3-70b-versatile", 
                messages=[
                    {"role": "system", "content": "You are a creative marketing expert. Your copy should be compelling and tailored strictly to the platform and audience."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=600 if length == "Long" else 300
            )
            return response.choices[0].message.content.strip()
        except Exception as e:
            print(f"Groq API Error: {e}")
            # Fall through to fallback
            
    # --- Fallback Templates (Dynamic & Varied) ---
    print(f"Using dynamic fallback generation for {product_name}. Inputs: {target_audience}, {key_features}")
    
    # helper to insert features naturally
    features_text = f"featuring {key_features}" if key_features else ""
    audience_text = f"Perfect for {target_audience}!" if target_audience else ""
    
    # 1. Randomize Intros
    intros = {
        "Exciting": [
            f"🚀 {product_name} has arrived and it's a total game-changer!",
            f"⚠️ WARNING: {product_name} might cause extreme levels of excitement!",
            f"Pop the confetti! 🎉 {product_name} is finally here.",
            f"Ready to level up? Meet {product_name}."
        ],
        "Professional": [
            f"We are proud to announce the launch of {product_name}.",
            f"Maximize your productivity with the new {product_name}.",
            f"Introducing {product_name}: Innovation meets reliability.",
            f"Elevate your professional standards with {product_name}."
        ],
        "Casual": [
            f"So, I found this cool thing called {product_name}...",
            f"Y'all need to see {product_name}. Seriously.",
            f"Just got my hands on {product_name} and wow. 🤯",
            f"If you love {platform}, you're gonna love {product_name}."
        ]
    }
    
    # 2. Randomize Bodies (Integrated Features)
    bodies = {
        "Exciting": [
            f"This isn't just an update, it's a revolution. {features_text} It's exactly what you've been waiting for.",
            f"Imagine {key_features} but 10x faster and looking 100x cooler. {audience_text}",
            f"Be the envy of everyone on {platform} with {key_features}.",
            f"Don't just participate—dominate with the power of {product_name}. {features_text}"
        ],
        "Professional": [
            f"Designed with {key_features} in mind, it ensures seamless integration for {target_audience}.",
            f"Our team has engineered this to exceed rigorous demands. Key highlight: {key_features}.",
            f"Streamline your operations. {features_text} {audience_text}",
            f"Experience the difference that {key_features} makes to your workflow."
        ],
        "Casual": [
            f"It's been such a vibe using this on {platform} lately. I mean, {key_features}? Yes please.",
            f"Honestly, it just works. {features_text} No hassle, just good results.",
            f"Perfect for those lazy Sundays or busy Mondays alike. {audience_text}",
            f"My friends keep asking me about the {key_features}. It's wild!"
        ]
    }
    
    # 3. Randomize Outros / CTAs
    outros = {
        "Exciting": [
            "Grab yours BEFORE they sell out! 🏃💨",
            "Click the link to witness the magic! ✨",
            "Don't wait—the future is now!",
            "Join the revolution today. 🔥"
        ],
        "Professional": [
            "Visit our website to schedule a demo.",
            "Invest in excellence today.",
            "Learn more about our enterprise solutions.",
            "Contact us for a quote."
        ],
        "Casual": [
            "Link in bio, check it out! 👇",
            "Trust me, you won't regret it.",
            "Hit me up if you have questions!",
            "Treat yourself. You deserve it. 💖"
        ]
    }
    
    # 4. Randomize Hashtags
    hashtags = {
        "Exciting": "#Hype #NewDrop #MustHave #Winning",
        "Professional": "#Business #Growth #Innovation #Tech",
        "Casual": "#Chill #Vibes #DailyEssentials #LoveIt"
    }

    # Select random parts
    import random
    intro = random.choice(intros.get(tone, intros["Casual"]))
    body = random.choice(bodies.get(tone, bodies["Casual"]))
    outro = random.choice(outros.get(tone, outros["Casual"]))
    tags = hashtags.get(tone, "#New")
    
    # Assemble
    full_copy = f"{intro} {body} {outro} {tags}"
    
    # Length adjustment (Simple truncation/repeat for fallback)
    if length == "Short" and len(full_copy) > 150:
        full_copy = f"{intro} {body} {tags}" # Cut outro
    elif length == "Long":
        full_copy = f"{intro} {body} Furthermore, {product_name} is specifically designed for {target_audience}. {features_text} {outro} {tags}"

    return full_copy

# --- 4. NLP to SQL (Real Data) ---
import sqlite3

def load_data_to_db():
    """
    Loads CSV data into an in-memory SQLite database.
    Returns the connection object.
    """
    conn = sqlite3.connect(':memory:')
    
    # Load User History
    try:
        if os.path.exists("backend/data/user_history.csv"):
            df = pd.read_csv("backend/data/user_history.csv")
            df.to_sql('user_history', conn, index=False, if_exists='replace')
    except Exception as e:
        print(f"Error loading user_history: {e}")
        
    # Load Dummy Customers (if exists)
    try:
        if os.path.exists("backend/data/dummy_customers.csv"):
            df_customers = pd.read_csv("backend/data/dummy_customers.csv")
            df_customers.to_sql('customers', conn, index=False, if_exists='replace')
    except Exception as e:
        print(f"Error loading customers: {e}")
        
    return conn

def nlp_query_real_data(query_text):
    """
    1. Loads data to in-memory DB.
    2. Sends schema + question to Groq to get SQL.
    3. Executes SQL and returns results.
    """
    conn = load_data_to_db()
    cursor = conn.cursor()
    
    # Get schema info to help the AI
    schemas = ""
    try:
        for table in ['user_history', 'customers']:
            cursor.execute(f"PRAGMA table_info({table})")
            columns = [col[1] for col in cursor.fetchall()]
            if columns:
                schemas += f"Table '{table}' columns: {', '.join(columns)}\n"
    except:
        pass

    api_key = os.getenv("GROQ_API_KEY")
    
    # Default fallback if no API key or error
    if not api_key:
        return {"sql": "N/A (No API Key)", "results": [{"error": "Groq API Key missing. Cannot generate SQL."}]}

    try:
        client = Groq(api_key=api_key)
        
        system_prompt = (
            "You are a SQL expert. Convert the user's natural language question into a valid SQLite query. "
            "Available tables:\n" + schemas +
            "\nIMPORTANT: Return ONLY the raw SQL query. No markdown, no explanation."
        )
        
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": query_text}
            ],
            max_tokens=200
        )
        
        sql_query = response.choices[0].message.content.strip()
        
        # Clean up code blocks if the AI adds them (e.g., ```sql ... ```)
        sql_query = sql_query.replace("```sql", "").replace("```", "").strip()
        
        print(f"Executing Generated SQL: {sql_query}")
        
        try:
            cursor.execute(sql_query)
            columns = [description[0] for description in cursor.description]
            rows = cursor.fetchall()
            
            results = []
            for row in rows:
                results.append(dict(zip(columns, row)))
                
            return {"sql": sql_query, "results": results}
            
        except Exception as db_e:
            return {"sql": sql_query, "results": [{"error": f"SQL Execution Failed: {str(db_e)}"}]}
            
    except Exception as e:
        print(f"Groq/DB Error: {e}")
        return {"sql": "Error", "results": [{"error": str(e)}]}

# --- 6. Competitor Intelligence & Market Positioning ---
import json

def analyze_competitor_positioning(product_name, product_features, target_audience, product_category):
    """
    Analyzes competitors and suggests unique market positioning using Groq AI.
    NOW WITH AUTO-RESEARCH: AI automatically finds competitors based on product category.
    
    Args:
        product_name: Your product name
        product_features: Your product's key features
        target_audience: Your target market
        product_category: Product category (e.g., "smartwatches", "laptops")
    
    Returns:
        {
            "competitors_found": [{"name": "X", "features": "Y"}, ...],
            "competitive_analysis": "Summary of competitor landscape",
            "market_gaps": ["Gap 1", "Gap 2", ...],
            "positioning_suggestion": "Recommended unique angle",
            "messaging_samples": ["Sample 1", "Sample 2", ...],
            "differentiation_strategy": "How to stand out"
        }
    """
    api_key = os.getenv("GROQ_API_KEY")
    
    # Fallback if no API key
    if not api_key:
        return {
            "competitors_found": [],
            "competitive_analysis": "Groq API key not configured. Using fallback analysis.",
            "market_gaps": ["Unable to analyze without AI"],
            "positioning_suggestion": f"Position {product_name} based on your unique features: {product_features}",
            "messaging_samples": [
                f"Introducing {product_name} - {product_features}",
                f"Perfect for {target_audience}",
                f"Experience the difference with {product_name}"
            ],
            "differentiation_strategy": "Focus on your unique features and target audience needs."
        }
    
    try:
        client = Groq(api_key=api_key)
        
        # STEP 1: AI Auto-Research - Find Competitors
        research_prompt = f"""
Based on your knowledge, identify the top 5 major competitors in the {product_category} market.

For each competitor, provide:
1. Brand/Product name
2. Their key features and positioning

Format your response as a JSON array:
[
  {{"name": "Competitor 1", "features": "Key features and positioning"}},
  {{"name": "Competitor 2", "features": "Key features and positioning"}},
  ...
]

Only return the JSON array, no other text.
"""
        
        research_response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": "You are a market research expert. Provide accurate, factual information about major brands and products."},
                {"role": "user", "content": research_prompt}
            ],
            max_tokens=800,
            temperature=0.3  # Lower temperature for more factual responses
        )
        
        competitors_text = research_response.choices[0].message.content.strip()
        
        # Parse AI-generated competitors
        try:
            # Clean up markdown code blocks if present
            if "```json" in competitors_text:
                competitors_text = competitors_text.split("```json")[1].split("```")[0].strip()
            elif "```" in competitors_text:
                competitors_text = competitors_text.split("```")[1].split("```")[0].strip()
            
            competitors = json.loads(competitors_text)
        except:
            # Fallback if JSON parsing fails
            competitors = [
                {"name": "Major Competitor 1", "features": "Industry standard features"},
                {"name": "Major Competitor 2", "features": "Premium positioning"},
                {"name": "Major Competitor 3", "features": "Budget-friendly option"}
            ]
        
        # Build competitor summary for analysis
        competitor_summary = "\n".join([
            f"- {comp.get('name', 'Unknown')}: {comp.get('features', 'N/A')}"
            for comp in competitors
        ])
        
        # STEP 2: Competitive Analysis
        system_prompt = (
            "You are a strategic marketing consultant specializing in competitive analysis and market positioning. "
            "Your job is to analyze competitors and identify unique positioning opportunities. "
            "Provide actionable, specific recommendations."
        )
        
        analysis_prompt = f"""
Analyze this competitive landscape and suggest unique positioning:

MY PRODUCT:
- Name: {product_name}
- Features: {product_features}
- Target Audience: {target_audience}
- Category: {product_category}

COMPETITORS (AI-researched):
{competitor_summary}

Please provide:
1. COMPETITIVE ANALYSIS: What are competitors focusing on? What are their strengths?
2. MARKET GAPS: What needs are underserved? What angles are competitors missing?
3. POSITIONING SUGGESTION: What unique angle should we take? Be specific.
4. MESSAGING SAMPLES: Provide 5 different taglines/messaging angles that differentiate us
5. DIFFERENTIATION STRATEGY: Concrete tactics to stand out

Format your response as JSON with keys: competitive_analysis, market_gaps (array), positioning_suggestion, messaging_samples (array of 5), differentiation_strategy
"""
        
        analysis_response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": analysis_prompt}
            ],
            max_tokens=1500,
            temperature=0.7
        )
        
        ai_response = analysis_response.choices[0].message.content.strip()
        
        # Parse analysis response
        try:
            # Remove markdown code blocks if present
            if "```json" in ai_response:
                ai_response = ai_response.split("```json")[1].split("```")[0].strip()
            elif "```" in ai_response:
                ai_response = ai_response.split("```")[1].split("```")[0].strip()
            
            result = json.loads(ai_response)
            
            # Return with AI-found competitors
            return {
                "competitors_found": competitors,
                "competitive_analysis": result.get("competitive_analysis", "Analysis not available"),
                "market_gaps": result.get("market_gaps", []),
                "positioning_suggestion": result.get("positioning_suggestion", "No suggestion available"),
                "messaging_samples": result.get("messaging_samples", []),
                "differentiation_strategy": result.get("differentiation_strategy", "Strategy not available")
            }
            
        except json.JSONDecodeError:
            # If JSON parsing fails, return structured fallback
            return {
                "competitors_found": competitors,
                "competitive_analysis": ai_response[:500],
                "market_gaps": ["See analysis above"],
                "positioning_suggestion": "Review the full analysis for positioning insights",
                "messaging_samples": ["See analysis for messaging suggestions"],
                "differentiation_strategy": ai_response[500:1000] if len(ai_response) > 500 else "See analysis above"
            }
            
    except Exception as e:
        print(f"Competitor Analysis Error: {e}")
        return {
            "competitors_found": [],
            "competitive_analysis": f"Error: {str(e)}",
            "market_gaps": [],
            "positioning_suggestion": "Unable to generate positioning due to error",
            "messaging_samples": [],
            "differentiation_strategy": "Please try again"
        }

    """
    Analyzes competitors and suggests unique market positioning using Groq AI.
    
    Args:
        product_name: Your product name
        product_features: Your product's key features
        target_audience: Your target market
        competitor_data: JSON string with competitor info [{"name": "X", "features": "Y"}, ...]
    
    Returns:
        {
            "competitive_analysis": "Summary of competitor landscape",
            "market_gaps": ["Gap 1", "Gap 2", ...],
            "positioning_suggestion": "Recommended unique angle",
            "messaging_samples": ["Sample 1", "Sample 2", ...],
            "differentiation_strategy": "How to stand out"
        }
    """
    api_key = os.getenv("GROQ_API_KEY")
    
    # Fallback if no API key
    if not api_key:
        return {
            "competitive_analysis": "Groq API key not configured. Using fallback analysis.",
            "market_gaps": ["Unable to analyze without AI"],
            "positioning_suggestion": f"Position {product_name} based on your unique features: {product_features}",
            "messaging_samples": [
                f"Introducing {product_name} - {product_features}",
                f"Perfect for {target_audience}",
                f"Experience the difference with {product_name}"
            ],
            "differentiation_strategy": "Focus on your unique features and target audience needs."
        }
    
    try:
        # Parse competitor data
        try:
            competitors = json.loads(competitor_data)
        except:
            competitors = []
        
        # Build competitor summary for prompt
        competitor_summary = "\n".join([
            f"- {comp.get('name', 'Unknown')}: {comp.get('features', 'N/A')}"
            for comp in competitors
        ]) if competitors else "No competitors provided"
        
        client = Groq(api_key=api_key)
        
        system_prompt = (
            "You are a strategic marketing consultant specializing in competitive analysis and market positioning. "
            "Your job is to analyze competitors and identify unique positioning opportunities. "
            "Provide actionable, specific recommendations."
        )
        
        user_prompt = f"""
Analyze this competitive landscape and suggest unique positioning:

MY PRODUCT:
- Name: {product_name}
- Features: {product_features}
- Target Audience: {target_audience}

COMPETITORS:
{competitor_summary}

Please provide:
1. COMPETITIVE ANALYSIS: What are competitors focusing on? What are their strengths?
2. MARKET GAPS: What needs are underserved? What angles are competitors missing?
3. POSITIONING SUGGESTION: What unique angle should we take? Be specific.
4. MESSAGING SAMPLES: Provide 5 different taglines/messaging angles that differentiate us
5. DIFFERENTIATION STRATEGY: Concrete tactics to stand out

Format your response as JSON with keys: competitive_analysis, market_gaps (array), positioning_suggestion, messaging_samples (array of 5), differentiation_strategy
"""
        
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            max_tokens=1500,
            temperature=0.7
        )
        
        ai_response = response.choices[0].message.content.strip()
        
        # Try to parse JSON response
        try:
            # Remove markdown code blocks if present
            if "```json" in ai_response:
                ai_response = ai_response.split("```json")[1].split("```")[0].strip()
            elif "```" in ai_response:
                ai_response = ai_response.split("```")[1].split("```")[0].strip()
            
            result = json.loads(ai_response)
            
            # Ensure all required keys exist
            return {
                "competitive_analysis": result.get("competitive_analysis", "Analysis not available"),
                "market_gaps": result.get("market_gaps", []),
                "positioning_suggestion": result.get("positioning_suggestion", "No suggestion available"),
                "messaging_samples": result.get("messaging_samples", []),
                "differentiation_strategy": result.get("differentiation_strategy", "Strategy not available")
            }
            
        except json.JSONDecodeError:
            # If JSON parsing fails, return the raw response in a structured format
            return {
                "competitive_analysis": ai_response[:500],
                "market_gaps": ["See analysis above"],
                "positioning_suggestion": "Review the full analysis for positioning insights",
                "messaging_samples": ["See analysis for messaging suggestions"],
                "differentiation_strategy": ai_response[500:1000] if len(ai_response) > 500 else "See analysis above"
            }
            
    except Exception as e:
        print(f"Competitor Analysis Error: {e}")
        return {
            "competitive_analysis": f"Error: {str(e)}",
            "market_gaps": [],
            "positioning_suggestion": "Unable to generate positioning due to error",
            "messaging_samples": [],
            "differentiation_strategy": "Please try again"
        }
