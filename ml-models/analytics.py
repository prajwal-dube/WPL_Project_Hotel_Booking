import pandas as pd
import numpy as np
import json
import os
from sklearn.linear_model import LinearRegression
from sklearn.cluster import KMeans
from sklearn.preprocessing import LabelEncoder

def run_analysis():
    data_dir = os.path.join(os.path.dirname(__file__), '..', 'data')
    csv_path = os.path.join(data_dir, 'bookings_data.csv')
    output_path = os.path.join(data_dir, 'insights.json')

    if not os.path.exists(csv_path):
        print("Data file not found. Please export data first.")
        return

    df = pd.read_csv(csv_path)

    if df.empty:
        print("Data file is empty.")
        return

    # 1. Demand Prediction (by Month)
    # Group by month and count bookings
    monthly_counts = df.groupby('booking_month').size().reset_index(name='booking_count')
    
    # Simple Regression: Month -> Count
    X = monthly_counts[['booking_month']].values
    y = monthly_counts['booking_count'].values
    
    model = LinearRegression()
    model.fit(X, y)
    
    # Predict for next few months (if we have many)
    future_months = np.array([[i] for i in range(1, 13)])
    predictions = model.predict(future_months)
    
    demand_trends = {
        "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        "actual": [int(monthly_counts[monthly_counts['booking_month'] == i]['booking_count'].iloc[0]) if i in monthly_counts['booking_month'].values else 0 for i in range(1, 13)],
        "predicted": predictions.tolist()
    }

    # 2. Location Popularity (Clustering)
    loc_counts = df.groupby('location').size().reset_index(name='count')
    # Use LabelEncoder to turn locations into numbers
    le = LabelEncoder()
    loc_counts['loc_encoded'] = le.fit_transform(loc_counts['location'])
    
    # Cluster locations based on booking counts
    # We use counts as the primary feature
    kmeans = KMeans(n_clusters=min(3, len(loc_counts)), random_state=42)
    loc_counts['cluster'] = kmeans.fit_predict(loc_counts[['count']])
    
    location_insights = []
    for _, row in loc_counts.iterrows():
        location_insights.append({
            "name": row['location'],
            "bookings": int(row['count']),
            "tier": "High" if row['cluster'] == loc_counts['cluster'].max() else "Regular"
        })

    # 3. Dynamic Pricing Suggestions
    # Higher demand months get higher pricing suggestions
    pricing_suggestions = []
    avg_price = df['total_price'].mean()
    for i, pred in enumerate(predictions):
        multiplier = 1 + (pred - np.mean(predictions)) / np.mean(predictions) * 0.2
        pricing_suggestions.append({
            "month": demand_trends["labels"][i],
            "multiplier": round(float(multiplier), 2),
            "suggested_price_adjustment": f"{round((multiplier-1)*100, 1)}%"
        })

    insights = {
        "demand_trends": demand_trends,
        "location_popularity": sorted(location_insights, key=lambda x: x['bookings'], reverse=True),
        "pricing_model": pricing_suggestions
    }

    with open(output_path, 'w') as f:
        json.dump(insights, f, indent=4)
    
    print("Insights generated and saved to data/insights.json")

if __name__ == "__main__":
    run_analysis()
