from backend.ml_service import nlp_query_real_data

print("--- Testing NLP Query ---")
# 1. Ask a question about user_history
question = "How many records are in the history?"
print(f"Question: {question}")
result = nlp_query_real_data(question)
print(f"SQL: {result['sql']}")
print(f"Result: {result['results']}")

# 2. Ask for specific data
question2 = "Show records where rating is 5"
print(f"\nQuestion: {question2}")
result2 = nlp_query_real_data(question2)
print(f"SQL: {result2['sql']}")
print(f"Result (First 2): {result2['results'][:2]}")
