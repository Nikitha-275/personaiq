import requests

url = "http://127.0.0.1:8000/segmentation"
files = {'file': open('backend/data/dummy_customers.csv', 'rb')}
data = {'clusters': 3}

try:
    response = requests.post(url, files=files, data=data) 
    if response.status_code == 200:
        print("Response received successfully.")
        # We can't easily parse the HTML here to see values without bs4, 
        # but we can check if the response text contains "High", "Middle", "Low"
        text = response.text
        if "High" in text and "Middle" in text and "Low" in text:
            print("Found 'High', 'Middle', 'Low' in response.")
        
        # Check if the specific labels are present in the expected HTML structure
        # (This is a loose check)
    else:
        print(f"Failed with status code: {response.status_code}")
except Exception as e:
    print(f"Error: {e}")
