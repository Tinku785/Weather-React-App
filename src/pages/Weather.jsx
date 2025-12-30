import { useState, useEffect } from 'react';
import { Search, Globe, Cloud, Calendar, Wind, Droplets, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Weather = () => {
    const [city, setCity] = useState('');
    const [weatherData, setWeatherData] = useState(null);
    const [forecastData, setForecastData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Auto-load a city on first visit if empty
    useEffect(() => {
        if (!weatherData) fetchWeather("London");
    }, []);

    const fetchWeather = async (queryCity) => {
        setLoading(true);
        setError('');

        try {
            const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

            // Parallel fetch for current weather and forecast
            const [currentRes, forecastRes] = await Promise.all([
                fetch(`https://api.openweathermap.org/data/2.5/weather?q=${queryCity}&units=metric&appid=${apiKey}`),
                fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${queryCity}&units=metric&appid=${apiKey}`)
            ]);

            if (!currentRes.ok) throw new Error('City not found');

            const current = await currentRes.json();
            const forecast = await forecastRes.json();

            setWeatherData(current);

            // Process forecast for the chart (next 24 hours, i.e., first 8 items of 3h intervals)
            const chartData = forecast.list.slice(0, 9).map(item => ({
                time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                temp: Math.round(item.main.temp),
                feels: Math.round(item.main.feels_like)
            }));

            setForecastData(chartData);

        } catch (err) {
            setError(err.message);
            setWeatherData(null);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (city) fetchWeather(city);
    };

    return (
        <div className="max-w-6xl mx-auto h-full flex flex-col">
            <header className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-white font-bold">Forecast Analytics</h1>
                    <p className="text-muted text-sm">Real-time predictive modeling</p>
                </div>

                <form onSubmit={handleSearch} className="relative w-full md:w-96">
                    <input
                        type="text"
                        placeholder="Search City (e.g. Dubai)"
                        className="input-field pl-12 bg-white/5 border-white/10 focus:bg-white/10"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                    />
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} style={{ top: '50%', transform: 'translateY(-50%)' }} />
                    <button type="submit" className="absolute right-2 top-1 bg-white/10 p-1.5 rounded-lg hover:bg-white/20 transition-colors" style={{ top: '0.25rem', padding: '0.375rem' }}>
                        <ArrowRight size={16} />
                    </button>
                </form>
            </header>

            {loading && (
                <div className="flex-1 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            )}

            {error && (
                <div className="p-4 bg-red-500/20 text-red-100 rounded-xl border border-red-500/30 mb-8 backdrop-blur-md">
                    ⚠️ System Alert: {error}
                </div>
            )}

            {weatherData && !loading && (
                <motion.div
                    className="flex flex-col gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {/* Main Info Strip */}
                    <div className="glass-card p-8 flex flex-col md:flex-row justify-between items-center relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-500/20 transition-colors duration-700"></div>

                        <div className="flex items-center gap-6 z-10">
                            <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl shadow-lg shadow-blue-500/30">
                                <Globe size={40} color="white" />
                            </div>
                            <div>
                                <h2 className="text-4xl font-bold tracking-tight">{weatherData.name}, <span className="text-muted">{weatherData.sys.country}</span></h2>
                                <div className="flex items-center gap-3 text-gray-300 mt-2">
                                    <span className="px-3 py-1 bg-white/10 rounded-full text-sm capitalize">{weatherData.weather[0].description}</span>
                                    <span className="text-sm">H: {Math.round(weatherData.main.temp_max)}° L: {Math.round(weatherData.main.temp_min)}°</span>
                                </div>
                            </div>
                        </div>

                        <div className="text-right z-10 mt-6 md:mt-0">
                            <div className="text-7xl font-bold tracking-tighter text-white">{Math.round(weatherData.main.temp)}°</div>
                        </div>
                    </div>

                    {/* Chart Section */}
                    <div className="glass-card p-8 h-[500px] flex flex-col">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-semibold flex items-center gap-2">
                                <Calendar size={20} className="text-primary" />
                                24-Hour Temperature Trend
                            </h3>
                            <div className="flex gap-4 text-sm text-muted">
                                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Temp</span>
                                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500/50"></span> Feels Like</span>
                            </div>
                        </div>

                        <div style={{ width: '100%', height: '100%', minHeight: '300px' }}>
                            <ResponsiveContainer>
                                <AreaChart data={forecastData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                    <XAxis dataKey="time" stroke="#64748b" tickMargin={10} />
                                    <YAxis stroke="#64748b" unit="°" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                                        itemStyle={{ color: '#f8fafc' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="temp"
                                        stroke="#10b981"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorTemp)"
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="feels"
                                        stroke="#3b82f6"
                                        strokeWidth={2}
                                        strokeDasharray="5 5"
                                        fill="none"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Additional details grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { label: 'Humidity', val: `${weatherData.main.humidity}%`, icon: <Droplets size={24} className="text-blue-400" />, bg: 'bg-blue-500/10' },
                            { label: 'Pressure', val: `${weatherData.main.pressure} hPa`, icon: <span className="text-2xl">🌡️</span>, bg: 'bg-orange-500/10' },
                            { label: 'Wind Speed', val: `${weatherData.wind.speed} m/s`, icon: <Wind size={24} className="text-gray-400" />, bg: 'bg-gray-500/10' },
                            { label: 'Clouds', val: `${weatherData.clouds.all}%`, icon: <Cloud size={24} className="text-white" />, bg: 'bg-white/10' },
                        ].map((item, idx) => (
                            <div key={idx} className={`glass-card p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors ${item.bg}`}>
                                <div className="mb-3 opacity-90">{item.icon}</div>
                                <span className="text-muted text-xs uppercase tracking-wider mb-1">{item.label}</span>
                                <span className="text-xl font-bold">{item.val}</span>
                            </div>
                        ))}
                    </div>

                </motion.div>
            )}

            {!weatherData && !loading && !error && (
                <div className="glass-card p-12 flex flex-col items-center justify-center text-center opacity-50 flex-1">
                    <Cloud size={64} className="mb-4 text-muted" />
                    <p className="text-xl">Search for a city to view detailed analytics.</p>
                </div>
            )}
        </div>
    );
};

export default Weather;
