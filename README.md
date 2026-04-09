# Hotel Booking Web Application

A production-ready, full-stack hotel booking platform featuring a React frontend, Django REST API backend, and an integrated Machine Learning pipeline for demand prediction and pricing optimization.

## Features

- **Sunset Dune UI**: A premium tailored dark mode/light mode responsive React application.
- **Django Backend**: Scalable API using Django REST Framework and JWT authentication.
- **Machine Learning**: Scikit-Learn models analyzing booking data for dynamic pricing and location clustering.
- **Interactive Chatbot**: Built-in chatbot engine for seamless user queries.
- **Analytics Dashboard**: Real-time admin charts powered by Recharts.

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
python -m venv venv
# On Windows: venv\\Scripts\\activate
# On Mac/Linux: source venv/bin/activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python seed_db.py # Generates dummy data and initial admin user
python manage.py runserver
```

### 2. ML Pipeline Setup

```bash
# Export mock booking data
cd backend
python export_data.py
# Run ML analysis to generate insights.json
cd ../ml-models
python analytics.py
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Defaults

Admin User: `admin` / `admin123`
Regular User: Register directly through the platform or use seeded users.

## Project Structure

- `/backend` - Django application.
- `/frontend` - Vite/React Single Page Application.
- `/ml-models` - Machine learning analytics scripts.
- `/data` - Data drops for CSV and JSON ML insights.
