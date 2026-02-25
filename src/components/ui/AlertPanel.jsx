import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, AlertTriangle, BatteryLow, ZapOff, X } from 'lucide-react';

const alerts = [
    { id: 1, type: 'warning', title: 'High Usage Alert', message: 'Sector A consumption exceeding 85%', icon: AlertTriangle, color: 'orange' },
    { id: 2, type: 'critical', title: 'Node Failure', message: 'PRX-042 (Wind Turbine) is offline', icon: ZapOff, color: 'red' },
    { id: 3, type: 'info', title: 'Battery Low', message: 'Storage Unit B at 15% capacity', icon: BatteryLow, color: 'electric' },
];

const AlertPanel = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-6 rounded-3xl h-full"
        >
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold dark:text-white flex items-center gap-2">
                    <Bell size={20} className="text-eco-500" />
                    Recent Alerts
                </h3>
                <span className="px-2 py-1 bg-red-500 text-white text-[10px] font-bold rounded-full">3 NEW</span>
            </div>

            <div className="space-y-4">
                {alerts.map((alert, idx) => (
                    <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer group"
                    >
                        <div className={`p-2 rounded-xl h-fit bg-${alert.color}-500/10 text-${alert.color}-500`}>
                            <alert.icon size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold dark:text-white truncate">{alert.title}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{alert.message}</p>
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                            <X size={14} />
                        </button>
                    </motion.div>
                ))}
            </div>

            <button className="w-full mt-6 py-3 text-sm font-semibold text-slate-500 hover:text-eco-500 transition-colors border-t border-slate-100 dark:border-slate-800">
                View All Notifications
            </button>
        </motion.div>
    );
};

export default AlertPanel;
