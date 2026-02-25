import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Activity, Leaf, Battery, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const icons = {
    zap: Zap,
    activity: Activity,
    leaf: Leaf,
    battery: Battery,
};

const MetricCard = ({ title, value, unit, trend, isUp, icon, color, index }) => {
    const Icon = icons[icon];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass p-6 rounded-3xl card-hover relative overflow-hidden group"
        >
            {/* Background Glow */}
            <div className={`absolute -right-4 -top-4 w-24 h-24 bg-${color}-500/10 blur-3xl group-hover:bg-${color}-500/20 transition-all duration-500 rounded-full`}></div>

            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl bg-${color}-500/10 text-${color}-500 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={24} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${isUp ? 'text-eco-500' : 'text-red-500'}`}>
                    {isUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    {trend}
                </div>
            </div>

            <div>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-1">{title}</p>
                <div className="flex items-baseline gap-2">
                    <h3 className="text-2xl font-bold dark:text-white">{value}</h3>
                    <span className="text-slate-400 text-sm">{unit}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default MetricCard;
