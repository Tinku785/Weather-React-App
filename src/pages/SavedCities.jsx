import { useState, useEffect } from 'react';
import { Trash2, MapPin, Plus, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SavedCities = () => {
    const [cities, setCities] = useState([]);
    const [newCity, setNewCity] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('omniweather_saved_cities');
        if (saved) {
            setCities(JSON.parse(saved));
        } else {
            // Default mock if empty
            setCities([
                { id: 1, name: 'London', country: 'GB', temp: 12, desc: 'Drizzle' },
                { id: 2, name: 'Tokyo', country: 'JP', temp: 19, desc: 'Cloudy' }
            ]);
        }
    }, []);

    // Save to local storage whenever cities change
    useEffect(() => {
        localStorage.setItem('omniweather_saved_cities', JSON.stringify(cities));
    }, [cities]);

    const addCity = async (e) => {
        e.preventDefault();
        if (!newCity.trim()) return;

        // check for duplicates
        if (cities.some(c => c.name.toLowerCase() === newCity.toLowerCase())) {
            setError('City already saved');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${newCity}&units=metric&appid=${import.meta.env.VITE_WEATHER_API_KEY}`
            );

            if (!res.ok) throw new Error('City not found');

            const data = await res.json();
            const cityObj = {
                id: Date.now(),
                name: data.name,
                country: data.sys.country,
                temp: Math.round(data.main.temp),
                desc: data.weather[0].description
            };

            setCities(prev => [...prev, cityObj]);
            setNewCity('');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const removeCity = (id) => {
        setCities(cities.filter(city => city.id !== id));
    };

    return (
        <div className="max-w-5xl mx-auto h-full">
            <header className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                <div>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-500">Saved Locations</h1>
                    <p className="text-muted">Manage your personal weather hubs</p>
                </div>

                <form onSubmit={addCity} className="relative w-full md:w-80">
                    <input
                        type="text"
                        placeholder="Add new city..."
                        className="input-field pr-20"
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="absolute right-1 top-1 btn-primary py-1.5 px-3 text-xs"
                        disabled={loading}
                        style={{ top: '0.25rem', right: '0.25rem' }}
                    >
                        {loading ? 'Adding...' : <><Plus size={16} /> Add</>}
                    </button>
                </form>
            </header>

            {error && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 p-3 bg-red-500/20 text-red-200 rounded-lg text-sm border border-red-500/30"
                >
                    {error}
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {cities.map((city) => (
                        <motion.div
                            key={city.id}
                            layout
                            className="glass-card p-6 relative group overflow-hidden"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="flex justify-between items-start z-10 relative">
                                <div>
                                    <h2 className="text-2xl font-bold flex items-center gap-2">
                                        <MapPin size={20} className="text-emerald-400" /> {city.name}
                                    </h2>
                                    <p className="text-muted text-sm font-mono mt-1">{city.country}</p>
                                </div>
                                <div className="text-5xl font-light tracking-tighter">{city.temp}°</div>
                            </div>

                            <div className="mt-8 flex justify-between items-end z-10 relative">
                                <span className="text-lg capitalize px-3 py-1 bg-white/5 rounded-full text-sm">{city.desc}</span>
                                <button
                                    onClick={() => removeCity(city.id)}
                                    className="p-2 bg-red-500/10 text-red-400 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-500/20 transform translate-x-2 group-hover:translate-x-0"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            {/* Decor */}
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gradient-to-tl from-emerald-500/20 to-transparent rounded-full blur-2xl group-hover:bg-emerald-500/30 transition-colors"></div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {cities.length === 0 && (
                    <div className="col-span-full py-20 text-center text-muted border-2 border-dashed border-white/10 rounded-3xl">
                        <p>No cities saved yet. Add one to get started!</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SavedCities;
