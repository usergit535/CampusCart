from flask import Flask, request, jsonify
from flask_cors import CORS
from smart_search_ai import analyze_query_with_ai
from dotenv import load_dotenv
load_dotenv()
import joblib
import pandas as pd
import numpy as np
import os

from sentiment import analyze_query
from recommender import ProductRecommender

app = Flask(__name__)
CORS(app, origins=['http://localhost:5173'])

# ── Load Price Model ──
price_model = None
price_model_path = 'models/price_predictor.pkl'

# ── Load Recommender ──
recommender = None
recommender_path = 'models/recommender.pkl'

# ── Products Data ──
products_data = []

def load_models():
    global price_model, recommender, products_data

    # load price model
    if os.path.exists(price_model_path):
        price_model = joblib.load(price_model_path)
        print("✅ Price model loaded!")
    else:
        print("❌ Price model not found. Run train.py first.")

    # load products data from CSV
    try:
        df = pd.read_csv('data/products.csv')
        products_data = df.to_dict('records')

        # add id to each product
        for i, p in enumerate(products_data):
            p['id'] = i + 1

        # train recommender
        recommender = ProductRecommender()
        recommender.fit(products_data)
        print("✅ Recommender loaded!")
    except Exception as e:
        print(f"❌ Recommender error: {e}")

load_models()

# ── Health Check ──
@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'ok',
        'price_model': price_model is not None,
        'recommender': recommender is not None
    })

# ── Price Prediction ──
@app.route('/predict-price', methods=['POST'])
def predict_price():
    if price_model is None:
        return jsonify({'error': 'Price model not loaded'}), 500

    data = request.get_json()
    category = data.get('category', '')
    condition = data.get('condition', '')
    original_price = data.get('original_price', 0)

    if not category or not condition or not original_price:
        return jsonify({'error': 'Missing required fields'}), 400

    try:
        input_data = pd.DataFrame({
            'category': [category],
            'condition': [condition],
            'original_price': [float(original_price)]
        })

        predicted_price = price_model.predict(input_data)[0]
        margin = predicted_price * 0.15
        min_price = max(0, int(predicted_price - margin))
        max_price = int(predicted_price + margin)
        suggested_price = int(predicted_price)

        return jsonify({
            'suggested_price': suggested_price,
            'min_price': min_price,
            'max_price': max_price,
            'message': f'Based on similar listings, we suggest ₹{min_price} - ₹{max_price}'
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

# ── Smart Search ──
# ── Smart Search (AI Powered) ──
@app.route('/smart-search', methods=['POST'])
def smart_search():
    data = request.get_json()
    query = data.get('query', '')

    if not query:
        return jsonify({'error': 'Query is required'}), 400

    try:
        # try OpenAI first
        result = analyze_query_with_ai(query)
        return jsonify(result)
    except Exception as e:
        # fallback to rule based
        from sentiment import analyze_query
        result = analyze_query(query)
        result['powered_by'] = 'rule_based'
        return jsonify(result)

# ── Recommendations ──
@app.route('/recommend', methods=['POST'])
def recommend():
    if recommender is None:
        return jsonify({'recommendations': []}), 200

    data = request.get_json()
    product_id = data.get('product_id')
    category = data.get('category', '')
    title = data.get('title', '')

    try:
        if product_id:
            recs = recommender.recommend(product_id)
        else:
            # recommend by category if no product_id
            similar = [p for p in products_data
                      if p.get('category') == category][:4]
            recs = similar

        return jsonify({'recommendations': recs})
    except Exception as e:
        return jsonify({'recommendations': [], 'error': str(e)}), 200

# ── Categories ──
@app.route('/categories', methods=['GET'])
def get_categories():
    return jsonify({
        'categories': [
            'Books',
            'Electronics',
            'Tech Gadgets',
            'Hostel Essentials'
        ],
        'conditions': [
            'Brand New',
            'Like New',
            'Good',
            'Fair'
        ]
    })

if __name__ == '__main__':
    app.run(port=5001, debug=True)