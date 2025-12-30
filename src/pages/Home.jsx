import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wind, Droplets, Sun, Sunrise, Sunset, Eye, Gauge, Thermometer, Navigation } from 'lucide-react';

const Home = () => {
    const [currentWeather, setCurrentWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [locationStatus, setLocationStatus] = useState('Locating...');

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
                },
                (error) => {
                    console.warn("Geolocation denied/error", error);
                    setLocationStatus('Using default location');
                    fetchWeatherByCity("London"); // Fallback
                }
            );
        } else {
            fetchWeatherByCity("London");
        }
    }, []);

    const fetchWeatherByCoords = async (lat, lon) => {
        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
            );
            const data = await res.json();
            setCurrentWeather(data);
        } catch (error) {
            console.error("Failed to fetch weather", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchWeatherByCity = async (city) => {
        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
            );
            const data = await res.json();
            setCurrentWeather(data);
        } catch (error) {
            console.error("Failed to fetch weather", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="h-full flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
            <p className="text-muted text-lg animate-pulse">{locationStatus}</p>
        </div>
    );

    return (
        <div className="page-container h-full overflow-y-auto">
            <header className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-4xl mb-2 font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Dashboard</h1>
                    <p className="text-muted flex items-center gap-2">
                        <Navigation size={14} className="text-primary" />
                        Local Atmospheric Conditions
                    </p>
                </div>
                <div className="text-right hidden md:block">
                    <p className="text-3xl font-bold tracking-tight">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    <p className="text-sm text-muted">{new Date().toDateString()}</p>
                </div>
            </header>

            {/* Main Hero Section */}
            {currentWeather && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

                    {/* Main Card */}
                    <motion.div
                        className="glass-card p-8 lg:col-span-2 flex flex-col justify-between relative overflow-hidden group min-h-[300px]"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {/* Dynamic Background based on day/night */}
                        <div className={`absolute inset-0 opacity-20 transition-opacity duration-1000 ${currentWeather.weather[0].icon.includes('n') ? 'bg-indigo-900' : 'bg-blue-500'}`}></div>

                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center">
                            <div>
                                <h2 className="text-5xl font-bold mb-2 tracking-tight">{currentWeather.name}</h2>
                                <div className="flex items-center gap-3">
                                    <span className="text-xl text-muted capitalize px-3 py-1 bg-white/10 rounded-full">{currentWeather.weather[0].description}</span>
                                </div>
                            </div>
                            <div className="text-9xl font-thin tracking-tighter mt-4 md:mt-0">
                                {Math.round(currentWeather.main.temp)}°
                            </div>
                        </div>

                        <div className="relative z-10 mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                            <div className="flex flex-col gap-1">
                                <span className="text-muted text-xs uppercase tracking-wider flex items-center gap-2"><Wind size={14} /> Wind</span>
                                <span className="text-2xl font-bold">{currentWeather.wind.speed} <span className="text-sm font-normal text-muted">m/s</span></span>
                            </div>
                            <div className="flex flex-col gap-1 border-l border-white/10 pl-6">
                                <span className="text-muted text-xs uppercase tracking-wider flex items-center gap-2"><Droplets size={14} /> Humidity</span>
                                <span className="text-2xl font-bold">{currentWeather.main.humidity}<span className="text-sm font-normal text-muted">%</span></span>
                            </div>
                            <div className="flex flex-col gap-1 border-l border-white/10 pl-6">
                                <span className="text-muted text-xs uppercase tracking-wider flex items-center gap-2"><Eye size={14} /> Visibility</span>
                                <span className="text-2xl font-bold">{(currentWeather.visibility / 1000).toFixed(1)} <span className="text-sm font-normal text-muted">km</span></span>
                            </div>
                        </div>

                        {/* Decorative background glow */}
                        <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none"></div>
                    </motion.div>

                    {/* Sun Cycle Card */}
                    <motion.div
                        className="glass-card p-8 flex flex-col justify-between"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-muted uppercase tracking-wider text-xs font-bold">Solar Cycle</h3>
                            <Sun size={20} className="text-yellow-400" />
                        </div>

                        <div className="relative h-40 flex items-center justify-center my-4">
                            {/* Semi-circle */}
                            <div className="w-56 h-28 border-t-2 border-r-2 border-l-2 border-white/10 rounded-t-full absolute bottom-0 overflow-hidden">
                                <div className="w-full h-full bg-gradient-to-b from-yellow-500/10 to-transparent"></div>
                            </div>
                            {/* Animated Sun Position (approximate) */}
                            <motion.div
                                className="absolute bottom-0 w-full h-full"
                                initial={{ rotate: -90 }}
                                animate={{ rotate: 0 }}
                                transition={{ duration: 2, ease: "easeOut" }}
                            >
                                <div className="w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.8)] absolute left-0 bottom-0 transform -translate-x-1/2 translate-y-1/2 origin-bottom-right" style={{ offsetPath: 'path("M 0 100 A 100 100 0 0 1 200 100")', offsetDistance: '50%' }}></div>
                            </motion.div>

                            <div className="absolute bottom-4 text-3xl font-bold">{Math.round(currentWeather.main.temp_max)}°</div>
                        </div>

                        <div className="flex justify-between text-sm mt-auto">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2 text-muted text-xs uppercase">
                                    <Sunrise size={14} className="text-orange-400" /> Sunrise
                                </div>
                                <span className="font-mono text-lg">{new Date(currentWeather.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <div className="text-right flex flex-col gap-1 items-end">
                                <div className="flex items-center gap-2 text-muted text-xs uppercase">
                                    Sunset <Sunset size={14} className="text-purple-400" />
                                </div>
                                <span className="font-mono text-lg">{new Date(currentWeather.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Grid Stats */}
            {currentWeather && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div
                        className="glass-card p-6 flex flex-row items-center gap-6 hover:bg-white/5 transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="p-4 bg-red-500/10 rounded-2xl text-red-400 shadow-sm border border-red-500/20">
                            <Thermometer size={32} />
                        </div>
                        <div>
                            <p className="text-muted text-xs uppercase tracking-wider mb-1">Feels Like</p>
                            <p className="text-3xl font-bold">{Math.round(currentWeather.main.feels_like)}°</p>
                        </div>
                    </motion.div>

                    <motion.div
                        className="glass-card p-6 flex flex-row items-center gap-6 hover:bg-white/5 transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-400 shadow-sm border border-blue-500/20">
                            <Gauge size={32} />
                        </div>
                        <div>
                            <p className="text-muted text-xs uppercase tracking-wider mb-1">Pressure</p>
                            <p className="text-3xl font-bold">{currentWeather.main.pressure} <span className="text-base text-muted font-normal">hPa</span></p>
                        </div>
                    </motion.div>

                    <motion.div
                        className="glass-card p-6 flex flex-row items-center gap-6 hover:bg-white/5 transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="p-4 bg-indigo-500/10 rounded-2xl text-indigo-400 shadow-sm border border-indigo-500/20">
                            <Wind size={32} />
                        </div>
                        <div>
                            <p className="text-muted text-xs uppercase tracking-wider mb-1">Wind Gusts</p>
                            <p className="text-3xl font-bold">{currentWeather.wind.gust ? currentWeather.wind.gust : '0'} <span className="text-base text-muted font-normal">m/s</span></p>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Home;
