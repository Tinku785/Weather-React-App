import { useState, useRef, useEffect } from 'react';
import { Layers, Zap } from 'lucide-react';

const Maps = () => {
    const [activeLayer, setActiveLayer] = useState('precipitation');
    const [liveFeed, setLiveFeed] = useState(false);

    return (
        <div className="h-[calc(100vh-6rem)] flex flex-col">
            <div className="flex justify-between items-end mb-6">
                <div>
                    <h1 className="text-4xl">Global Radar</h1>
                    <p className="text-muted">Real-time precipitation and cloud cover layer.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveLayer(activeLayer === 'precipitation' ? 'wind' : 'precipitation')}
                        className={`btn-primary flex items-center gap-2 text-sm border border-white/10 ${activeLayer === 'wind' ? 'bg-blue-600' : 'bg-white/5'}`}
                    >
                        <Layers size={16} /> {activeLayer === 'precipitation' ? 'Precipitation' : 'Wind Speed'}
                    </button>
                    <button
                        onClick={() => setLiveFeed(!liveFeed)}
                        className={`btn-primary flex items-center gap-2 text-sm ${liveFeed ? 'bg-red-500 hover:bg-red-600' : ''}`}
                    >
                        <Zap size={16} /> {liveFeed ? 'LIVE FEED ON' : 'Live Feed'}
                    </button>
                </div>
            </div>

            <div className="glass-card flex-1 overflow-hidden relative border border-white/10 p-1 group">
                {/* Simulated Radar Scan Line */}
                {liveFeed && (
                    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
                        <div className="w-full h-1 bg-gradient-to-r from-transparent via-green-400/50 to-transparent absolute top-1/2 -translate-y-1/2 animate-[scan_4s_linear_infinite] shadow-[0_0_20px_rgba(74,222,128,0.5)]"></div>
                        <div className="absolute inset-0 bg-green-500/5 mix-blend-overlay animate-pulse"></div>
                    </div>
                )}

                <iframe
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    marginHeight="0"
                    marginWidth="0"
                    // Swap URLs or filters based on layer - checking standard OSM embeds or similar free options
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-124.7844079,24.7433195,-66.9513812,49.3457868&amp;layer=mapnik"
                    style={{
                        border: 'none',
                        borderRadius: '1rem',
                        filter: activeLayer === 'precipitation'
                            ? 'invert(90%) hue-rotate(180deg) contrast(85%) grayscale(20%)'
                            : 'invert(80%) hue-rotate(200deg) contrast(100%) grayscale(0%)',
                        transition: 'filter 0.5s ease'
                    }}
                ></iframe>

                {/* Dynamic Overlay details based on state */}
                <div className="absolute top-4 left-4 flex flex-col gap-2 z-30">
                    <div className="glass px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-green-400 flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${liveFeed ? 'bg-red-500 animate-pulse' : 'bg-gray-500'}`}></span>
                        system status: {liveFeed ? 'SCANNING' : 'STANDBY'}
                    </div>
                    <div className="glass px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-blue-400">
                        ● Mode: {activeLayer}
                    </div>
                </div>

                <div className="absolute bottom-4 right-4 bg-black/80 p-4 rounded-xl backdrop-blur-md border border-white/10 w-72 z-30">
                    <h3 className="text-lg font-bold mb-2">Sector Analysis</h3>
                    <div className="space-y-2 text-sm text-gray-300">
                        <div className="flex justify-between">
                            <span>Coordinates:</span>
                            <span className="font-mono text-primary">40.7128° N, 74.0060° W</span>
                        </div>
                        <div className="flex justify-between">
                            <span>View:</span>
                            <span>{activeLayer === 'precipitation' ? 'Doppler Radar' : 'Anemometer Map'}</span>
                        </div>
                        <div className="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-blue-500 to-red-500 w-2/3"></div>
                        </div>
                        <div className="flex justify-between text-xs text-muted mt-1">
                            <span>Clear</span>
                            <span>Storm</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Maps;
