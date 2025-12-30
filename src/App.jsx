import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Weather from './pages/Weather';
import Maps from './pages/Locate';
import SavedCities from './pages/SavedCities';
import WeatherBot from './pages/AIAssistant';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="forecast" element={<Weather />} />
          <Route path="maps" element={<Maps />} />
          <Route path="saved" element={<SavedCities />} />
          <Route path="assistant" element={<WeatherBot />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
