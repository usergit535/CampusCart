import nltk
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
import re
import json

# Download required NLTK data
nltk.download('punkt', quiet=True)
nltk.download('stopwords', quiet=True)
nltk.download('punkt_tab', quiet=True)

# Keywords mapping
CATEGORY_KEYWORDS = {
    'Books': [
        'book', 'books', 'textbook', 'novel', 'notes', 'study',
        'material', 'pdf', 'ncert', 'reference', 'guide', 'manual',
        'literature', 'read', 'reading', 'exam', 'syllabus', 'subject',
        'chemistry', 'physics', 'maths', 'mathematics', 'biology',
        'engineering', 'jee', 'neet', 'competitive', 'paper', 'papers'
    ],
    'Electronics': [
        'electronic', 'electronics', 'headphone', 'headphones', 'earphone',
        'earphones', 'speaker', 'speakers', 'lamp', 'light', 'fan',
        'kettle', 'charger', 'cable', 'wire', 'phone', 'mobile',
        'smartwatch', 'watch', 'earbuds', 'bluetooth', 'wireless'
    ],
    'Tech Gadgets': [
        'gadget', 'gadgets', 'calculator', 'laptop', 'computer', 'mouse',
        'keyboard', 'arduino', 'raspberry', 'usb', 'hub', 'stand',
        'monitor', 'webcam', 'ssd', 'hard', 'drive', 'tablet',
        'graphics', 'coding', 'programming', 'tech', 'technology',
        'device', 'devices', 'accessories'
    ],
    'Hostel Essentials': [
        'hostel', 'room', 'dorm', 'dormitory', 'essential', 'essentials',
        'table', 'chair', 'bed', 'sheet', 'pillow', 'bucket',
        'organizer', 'storage', 'box', 'daily', 'use', 'household',
        'kitchen', 'cooking', 'utensil', 'utensils', 'cleaning',
        'fan', 'extension', 'board', 'clothes', 'drying', 'bottle',
        'water', 'mug', 'cup''kettle', 'noodle', 'electric', 'iron', 
        'heater', 'lamp', 'mirror', 'rack', 'hanger'       
    ]
}

PRICE_KEYWORDS = {
    'low': [
        'cheap', 'budget', 'affordable', 'low', 'inexpensive',
        'economical', 'less', 'under', 'below', 'minimum',
        'cheapest', 'lowest', 'free', 'discount', 'sale',
        'offer', 'deal', 'bargain', 'reasonable'
    ],
    'high': [
        'expensive', 'premium', 'high', 'quality', 'best',
        'top', 'excellent', 'good', 'superior', 'luxury',
        'professional', 'advanced', 'latest', 'new'
    ]
}

CONDITION_KEYWORDS = {
    'Brand New': ['new', 'brand', 'unused', 'sealed', 'unopened', 'fresh'],
    'Like New': ['like new', 'almost new', 'barely used', 'mint', 'excellent'],
    'Good': ['good', 'used', 'second hand', 'secondhand', 'working'],
    'Fair': ['fair', 'old', 'worn', 'damaged', 'repair', 'fix']
}

def analyze_query(query):
    query_lower = query.lower().strip()
    words = re.findall(r'\b\w+\b', query_lower)

    # Detect category
    detected_category = None
    category_scores = {}

    for category, keywords in CATEGORY_KEYWORDS.items():
        score = sum(1 for word in words if word in keywords)
        if score > 0:
            category_scores[category] = score

    if category_scores:
        detected_category = max(category_scores, key=category_scores.get)

    # Detect price range
    price_preference = None
    for price_level, keywords in PRICE_KEYWORDS.items():
        if any(word in keywords for word in words):
            price_preference = price_level
            break

    # Detect condition preference
    condition_preference = None
    for condition, keywords in CONDITION_KEYWORDS.items():
        if any(keyword in query_lower for keyword in keywords):
            condition_preference = condition
            break

    # Extract price number if mentioned
    price_numbers = re.findall(r'\b\d+\b', query_lower)
    max_price = None
    if price_numbers:
        numbers = [int(n) for n in price_numbers if int(n) > 10]
        if numbers:
            max_price = max(numbers)

    # Generate smart keywords
    stop_words = {'the', 'a', 'an', 'is', 'are', 'was', 'were',
                  'for', 'in', 'on', 'at', 'to', 'of', 'and',
                  'or', 'but', 'i', 'me', 'my', 'want', 'need',
                  'looking', 'find', 'get', 'buy', 'sell'}

    smart_keywords = [w for w in words
                      if w not in stop_words and len(w) > 2]

    return {
        'original_query': query,
        'detected_category': detected_category,
        'price_preference': price_preference,
        'condition_preference': condition_preference,
        'max_price': max_price,
        'smart_keywords': smart_keywords[:5],
        'confidence': len(category_scores) > 0
    }