# OmniWeather 🌦️

**Advanced Climate Intelligence Dashboard 2027**

OmniWeather is a futuristic, resume-ready React application delivering precise global weather analytics. Featuring a premium "Glassmorphism" UI, it integrates real-time satellite data, AI-driven consulting, and interactive data visualization for a next-gen user experience.

![OmniWeather Banner](https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1000&auto=format&fit=crop)

## ✨ key Features

- **🌍 Global Dashboard**: Auto-detects user location to stream hyper-local atmospheric conditions (Humidity, Pressure, Visibility).
- **📈 Predictive Analytics**: Interactive 24-hour temperature and "feels like" trend charts powered by `recharts`.
- **📡 Satellite Radar**: Simulated live-feed global radar with toggleable precipitation and wind sectors.
- **🤖 WeatherGenie AI**: A built-in AI assistant offering personalized climate advice and dress code recommendations.
- **💾 Smart Favorites**: Save and monitor critical locations with persisted data storage.
- **🌞 Solar Cycle**: Dynamic sunrise/sunset visualization based on real-time ephemeris data.

## 🛠️ Technology Stack

- **Core**: React 19, Vite 5
- **Styling**: Vanilla CSS3 (Custom Utility Framework + Glassmorphism)
- **Animation**: Framer Motion (Page transitions & Micro-interactions)
- **Data Viz**: Recharts (Responsive Area Charts)
- **Icons**: Lucide React
- **API**: OpenWeatherMap (Forecast & Current Weather)
- **State**: React Hooks + LocalStorage

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- An [OpenWeatherMap API Key](https://openweathermap.org/api)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/omniweather.git
   cd omniweather
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   Create a `.env` file in the root directory:
   ```env
   VITE_WEATHER_API_KEY=your_actual_api_key_here
   ```

4. **Run Locally**
   ```bash
   npm run dev
   ```
   Access the app at `http://localhost:5173`

## 🎨 Design Philosophy

This project moves away from generic Bootstrap/Tailwind look-alikes. It implements a custom CSS Architecture focused on:
- **Depth**: Using backdrop-filter and layered opacities.
- **Motion**: Every interaction has fluid feedback.
- **Dark Mode Native**: Designed primarily for high-contrast, low-eye-strain usage.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

*Coded with 💙 by [Your Name]*
