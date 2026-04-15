import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import joblib
import os

class ProductRecommender:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(
            stop_words='english',
            ngram_range=(1, 2)
        )
        self.products_df = None
        self.tfidf_matrix = None

    def fit(self, products):
        self.products_df = pd.DataFrame(products)

        # combine features for similarity
        self.products_df['combined'] = (
            self.products_df['title'] + ' ' +
            self.products_df['category'] + ' ' +
            self.products_df['condition']
        )

        self.tfidf_matrix = self.vectorizer.fit_transform(
            self.products_df['combined']
        )

        return self

    def recommend(self, product_id, top_n=4):
        if self.products_df is None:
            return []

        # find product index
        try:
            idx = self.products_df[
                self.products_df['id'] == product_id
            ].index[0]
        except IndexError:
            return []

        # calculate similarity
        sim_scores = cosine_similarity(
            self.tfidf_matrix[idx],
            self.tfidf_matrix
        ).flatten()

        # get top similar products
        sim_indices = sim_scores.argsort()[::-1][1:top_n + 1]

        recommendations = []
        for i in sim_indices:
            product = self.products_df.iloc[i].to_dict()
            product['similarity_score'] = float(sim_scores[i])
            recommendations.append(product)

        return recommendations

    def save(self, path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        joblib.dump(self, path)

    @staticmethod
    def load(path):
        if os.path.exists(path):
            return joblib.load(path)
        return None