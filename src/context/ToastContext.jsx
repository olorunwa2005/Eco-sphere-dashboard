import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = 'info') => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => removeToast(id), 5000);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
                <AnimatePresence>
                    {toasts.map(toast => (
                        <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
};

const icons = {
    info: <Info size={18} className="text-electric-500" />,
    error: <AlertCircle size={18} className="text-red-500" />,
    success: <CheckCircle size={18} className="text-eco-500" />,
    warning: <AlertTriangle size={18} className="text-orange-500" />,
};

const Toast = ({ message, type, onClose }) => (
    <motion.div
        initial={{ opacity: 0, x: 20, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 20, scale: 0.9 }}
        className="pointer-events-auto flex items-center gap-3 glass p-4 rounded-2xl shadow-2xl border-l-4 border-l-current min-w-[300px]"
        style={{ borderLeftColor: type === 'info' ? '#3b82f6' : type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#f59e0b' }}
    >
        <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-xl">
            {icons[type]}
        </div>
        <p className="flex-1 text-sm font-medium dark:text-white">{message}</p>
        <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
            <X size={16} />
        </button>
    </motion.div>
);

export const useToast = () => useContext(ToastContext);
