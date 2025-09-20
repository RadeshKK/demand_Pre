# AI-Powered Transportation Demand Prediction System

A comprehensive machine learning system for predicting transportation demand in real-time, built with Python Flask and modern web technologies.

## 🚀 Quick Start

### Prerequisites
- Python 3.7+
- pip (Python package manager)

### Installation & Running

1. **Clone or download the project**
2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application:**
   ```bash
   python app.py
   ```

4. **Access the application:**
   - **Landing Page:** http://127.0.0.1:5000/
   - **Map View:** http://127.0.0.1:5000/map
   - **Dashboard:** http://127.0.0.1:5000/dashboard
   - **Analytics:** http://127.0.0.1:5000/analytics

## 📱 Application Features

### 🏠 Landing Page (`/`)
- Professional landing page with project overview
- Navigation to all application features
- Technology stack showcase

### 🗺️ Map View (`/map`)
- Interactive OpenStreetMap with demand prediction
- Manual prediction tool with 4 ML models
- Real-time marker visualization
- Heatmap and location markers

### 📊 Dashboard (`/dashboard`)
- AI model performance metrics
- System statistics and analytics
- Technology overview

### 📈 Analytics (`/analytics`)
- Driver performance analytics
- Interactive charts and visualizations
- Real-time data generation

## 🤖 Machine Learning Models

The system includes 4 trained Random Forest classifiers:
- **Model 1:** Apartment Data (94.9% accuracy)
- **Model 2:** Metro Stations (99.9% accuracy)
- **Model 3:** Company Data (95.0% accuracy)
- **Model 4:** Parking Data (44.9% accuracy)

## 🛠️ Technology Stack

- **Backend:** Python Flask
- **Machine Learning:** Scikit-learn, Random Forest
- **Database:** MongoDB (for driver analytics)
- **Frontend:** HTML5, CSS3, JavaScript
- **Maps:** OpenStreetMap with Leaflet.js
- **Charts:** Chart.js
- **Styling:** Modern CSS with Glass Morphism

## 📁 Project Structure

```
Demand_predictionDriver_Analysis/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── models/               # Trained ML models
├── static/               # Static files (CSS, JS, images)
├── templates/            # HTML templates
│   ├── landing.html      # Landing page
│   ├── index.html        # Map view
│   ├── dashboard.html    # Dashboard
│   ├── analytics.html    # Analytics
│   ├── all_markers.html  # Location markers
│   └── heatmap.html      # Heatmap visualization
└── Dataset/              # Training data
```

## 🔧 API Endpoints

- `GET /` - Landing page
- `GET /map` - Map view with prediction interface
- `GET /dashboard` - Performance dashboard
- `GET /analytics` - Driver analytics
- `POST /predict` - Demand prediction API
- `GET /all_markers.html` - Location markers view
- `GET /heatmap.html` - Heatmap visualization

## 📊 Usage

1. **Start the application** with `python app.py`
2. **Navigate to the landing page** to explore features
3. **Use the Map View** for demand predictions:
   - Enter latitude, longitude, and time
   - Select a model
   - Get real-time predictions with visual markers
4. **View analytics** in the Dashboard and Analytics pages

## 🎯 Features

- ✅ Real-time demand prediction
- ✅ Interactive map visualization
- ✅ Multiple ML model support
- ✅ Professional UI/UX design
- ✅ Responsive design for all devices
- ✅ Driver performance analytics
- ✅ Heatmap visualization
- ✅ Location marker toggles

## 🔍 Troubleshooting

If you encounter any issues:
1. Ensure all dependencies are installed: `pip install -r requirements.txt`
2. Check that Python 3.7+ is being used
3. Verify all model files exist in the `models/` directory
4. Make sure port 5000 is available

## 📝 License

This project is for demonstration purposes, showcasing AI-powered transportation analytics.