import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import './index.css';
import { AnimatePresence } from 'framer-motion';

// Mock subpages
const PlaceholderPage = ({ title }) => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] glass rounded-3xl p-12 text-center">
        <h2 className="text-4xl font-bold dark:text-white mb-4">{title}</h2>
        <p className="text-slate-500 dark:text-slate-400">This module is currently processing live telemetry data.</p>
        <div className="mt-8 flex gap-2">
            <div className="w-2 h-2 rounded-full bg-eco-500 animate-bounce"></div>
            <div className="w-2 h-2 rounded-full bg-eco-500 animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 rounded-full bg-eco-500 animate-bounce [animation-delay:-0.3s]"></div>
        </div>
    </div>
);

const AnimatedRoutes = () => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Dashboard />} />
                <Route path="/solar" element={<PlaceholderPage title="Solar Array Telemetry" />} />
                <Route path="/wind" element={<PlaceholderPage title="Wind Turbine Analysis" />} />
                <Route path="/battery" element={<PlaceholderPage title="Battery Storage Systems" />} />
                <Route path="/grid" element={<PlaceholderPage title="Grid Infrastructure" />} />
            </Routes>
        </AnimatePresence>
    );
};

function App() {
    return (
        <ThemeProvider>
            <ToastProvider>
                <Router>
                    <Layout>
                        <AnimatedRoutes />
                    </Layout>
                </Router>
            </ToastProvider>
        </ThemeProvider>
    );
}

export default App;
