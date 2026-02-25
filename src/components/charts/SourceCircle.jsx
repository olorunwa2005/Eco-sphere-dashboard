import React from 'react';
import { motion } from 'framer-motion';

const SourceCircle = ({ label, percentage, color, icon: Icon }) => {
    const radius = 35;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-24 h-24 mb-3">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="transparent"
                        className="text-slate-100 dark:text-slate-800"
                    />
                    <motion.circle
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="6"
                        strokeDasharray={circumference}
                        fill="transparent"
                        strokeLinecap="round"
                        className={`text-${color}-500`}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-slate-800 dark:text-white">
                    <Icon size={20} />
                </div>
            </div>
            <span className="text-sm font-semibold dark:text-white">{percentage}%</span>
            <span className="text-xs text-slate-500 uppercase tracking-wider">{label}</span>
        </div>
    );
};

export default SourceCircle;
