from backend.ml_service import get_recommendations

def test_recommendations():
    print("Testing Recommendations Logic...")
    
    # Test User 1: Likes Electronics
    print("\n--- User 1 (Likes Electronics) ---")
    recs_1 = get_recommendations(1)
    for r in recs_1:
        print(f"- {r['name']} ({r['category']})")
        
    # Test User 2: Likes Fashion
    print("\n--- User 2 (Likes Fashion) ---")
    recs_2 = get_recommendations(2)
    for r in recs_2:
        print(f"- {r['name']} ({r['category']})")

if __name__ == "__main__":
    test_recommendations()
