import os
import json
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(api_key=os.getenv('OPENAI_API_KEY'))

SYSTEM_PROMPT = """
You are a smart search assistant for CampusCart — 
a student marketplace in India.

Analyze search queries and return a JSON response with:
- detected_category: one of ["Books", "Electronics", "Tech Gadgets", "Hostel Essentials"] or null
- price_preference: "low" or "high" or null
- condition_preference: one of ["Brand New", "Like New", "Good", "Fair"] or null
- max_price: number in INR or null
- smart_keywords: list of 3-5 important search keywords
- confidence: true or false

Rules:
- Books: textbooks, novels, notes, study material, exam papers
- Electronics: headphones, speakers, lamps, fans, smartwatch, charger
- Tech Gadgets: calculator, laptop accessories, arduino, raspberry pi, mouse, keyboard
- Hostel Essentials: kettle, table fan, study table, bedsheet, bucket, organizer, iron

Always return valid JSON only. No extra text.
"""

def analyze_query_with_ai(query):
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {
                    "role": "system",
                    "content": SYSTEM_PROMPT
                },
                {
                    "role": "user",
                    "content": f"Analyze this search query: {query}"
                }
            ],
            max_tokens=200,
            temperature=0.1
        )

        content = response.choices[0].message.content.strip()

        # parse JSON response
        result = json.loads(content)
        result['original_query'] = query
        result['powered_by'] = 'openai'
        return result

    except json.JSONDecodeError:
        # fallback to rule based if OpenAI returns invalid JSON
        from sentiment import analyze_query
        result = analyze_query(query)
        result['powered_by'] = 'rule_based'
        return result

    except Exception as e:
        print(f"OpenAI error: {e}")
        # fallback to rule based on any error
        from sentiment import analyze_query
        result = analyze_query(query)
        result['powered_by'] = 'rule_based'
        return result