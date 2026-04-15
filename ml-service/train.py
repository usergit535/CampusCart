import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score
import joblib
import os

# Load data
print("Loading data...")
df = pd.read_csv('data/products.csv')

print(f"Dataset size: {len(df)} products")
print(df.head())

# Features and target
X = df[['category', 'condition', 'original_price']]
y = df['price']

# Preprocessing
categorical_features = ['category', 'condition']
numerical_features = ['original_price']

preprocessor = ColumnTransformer(
    transformers=[
        ('cat', OneHotEncoder(handle_unknown='ignore'), categorical_features),
        ('num', 'passthrough', numerical_features)
    ]
)

# Pipeline
model = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('regressor', LinearRegression())
])

# Train test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
print("Training model...")
model.fit(X_train, y_train)

# Evaluate
y_pred = model.predict(X_test)
mae = mean_absolute_error(y_test, y_pred)
r2 = r2_score(y_test, y_pred)

print(f"Mean Absolute Error: ₹{mae:.2f}")
print(f"R2 Score: {r2:.2f}")

# Save model
os.makedirs('models', exist_ok=True)
joblib.dump(model, 'models/price_predictor.pkl')
print("Model saved to models/price_predictor.pkl")