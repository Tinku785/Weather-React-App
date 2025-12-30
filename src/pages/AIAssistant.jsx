import { useState, useRef, useEffect } from 'react';
import { Send, Bot, CloudLightning } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const WeatherBot = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm your Personal Meteorologist. Ask me about the forecast, UV index, or what to wear today.", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI delay and weatherproof responses
        setTimeout(() => {
            const responses = [
                "It's looking like a rainy afternoon. Definitely pack an umbrella if you're heading out.",
                "The UV index is currently High (8). Please wear sunscreen and sunglasses.",
                "Tomorrow will be sunny with a high of 28°C. Perfect weather for the beach!",
                "There is a severe thunderstorm warning in effect for your area until 8 PM. Stay indoors.",
                "Humidity is rising to 85%, so it might feel hotter than the actual temperature of 30°C."
            ];
            // Simple keyword matching for demo purposes
            let response = responses[Math.floor(Math.random() * responses.length)];
            if (input.toLowerCase().includes('wear')) response = "Light layers are recommended for today's 22°C breeze.";
            if (input.toLowerCase().includes('rain')) response = "Precipitation probability is 40% for the next hour.";

            setMessages(prev => [...prev, { id: Date.now() + 1, text: response, sender: 'bot' }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col max-w-4xl mx-auto" style={{ height: '80vh' }}>
            <header className="mb-6 flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg shadow-blue-500/20">
                    <CloudLightning size={32} color="white" />
                </div>
                <div>
                    <h1 className="text-3xl m-0">WeatherGenie</h1>
                    <p className="text-muted text-sm">AI Climate Consultant</p>
                </div>
            </header>

            <div className="glass-card flex-1 flex flex-col overflow-hidden mb-6 relative">
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <AnimatePresence>
                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[80%] p-4 rounded-2xl ${msg.sender === 'user'
                                            ? 'bg-blue-600 text-white rounded-br-none shadow-lg shadow-blue-500/20'
                                            : 'bg-white/10 text-gray-100 rounded-bl-none border border-white/5'
                                        }`}
                                >
                                    <p className="leading-relaxed">{msg.text}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex justify-start"
                        >
                            <div className="bg-white/10 p-4 rounded-2xl rounded-bl-none flex gap-2">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="p-4 border-t border-white/10 bg-black/20">
                    <form onSubmit={handleSend} className="relative">
                        <input
                            type="text"
                            placeholder="Ask 'Will it rain today?'..."
                            className="input-field pr-12"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            style={{ paddingRight: '3rem' }}
                        />
                        <button
                            type="submit"
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-primary hover:text-emerald-300 transition-colors"
                            style={{ top: '50%', transform: 'translateY(-50%)' }}
                        >
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default WeatherBot;
