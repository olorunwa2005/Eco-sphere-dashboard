import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const GridNode = ({ x, y, status, delay }) => (
    <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay }}
        style={{ left: `${x}%`, top: `${y}%` }}
        className="absolute -translate-x-1/2 -translate-y-1/2 group"
    >
        {/* Pulse effect */}
        {status === 'online' && (
            <div className="absolute inset-0 bg-eco-500 animate-ping rounded-full opacity-40"></div>
        )}

        {/* Node dot */}
        <div className={`w-3 h-3 rounded-full relative z-10 ${status === 'online' ? 'bg-eco-500 shadow-lg shadow-eco-500/50' : 'bg-red-500 shadow-lg shadow-red-500/50'
            }`}></div>

        {/* Tooltip */}
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform bg-slate-900 text-white text-[10px] px-2 py-1 rounded-md whitespace-nowrap z-20">
            Node PRX-{Math.floor(Math.random() * 1000)} • {status.toUpperCase()}
        </div>
    </motion.div>
);

const SmartGridMap = () => {
    const nodes = [
        { x: 20, y: 30, status: 'online' },
        { x: 45, y: 20, status: 'online' },
        { x: 75, y: 35, status: 'offline' },
        { x: 15, y: 65, status: 'online' },
        { x: 50, y: 75, status: 'online' },
        { x: 85, y: 60, status: 'online' },
        { x: 40, y: 45, status: 'online' },
        { x: 65, y: 65, status: 'online' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-6 rounded-3xl h-full w-full relative overflow-hidden flex flex-col"
        >
            <div className="mb-4">
                <h3 className="text-lg font-bold dark:text-white">Live Grid Map</h3>
                <p className="text-sm text-slate-500">Infrastructure distribution & health</p>
            </div>

            <div className="flex-1 bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl relative border border-slate-200 dark:border-slate-700 m-2">
                {/* Abstract Map Background Lines */}
                <svg className="absolute inset-0 w-full h-full opacity-10 dark:opacity-20">
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>

                {/* Nodes */}
                {nodes.map((node, i) => (
                    <GridNode key={i} {...node} delay={i * 0.15 + 0.5} />
                ))}

                {/* Animated Connections (Simulated) */}
                <svg className="absolute inset-0 w-full h-full">
                    <motion.path
                        d="M 20 30 L 45 20 L 75 35"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="opacity-20"
                    />
                    <motion.path
                        d="M 15 65 L 40 45 L 45 20"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2.5, repeat: Infinity }}
                        className="opacity-20"
                    />
                </svg>
            </div>

            <div className="mt-4 flex gap-4 text-xs font-medium">
                <div className="flex items-center gap-1.5 text-eco-500">
                    <div className="w-2 h-2 rounded-full bg-eco-500"></div> 12 Active
                </div>
                <div className="flex items-center gap-1.5 text-red-500">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div> 1 Offline
                </div>
            </div>
        </motion.div>
    );
};

export default SmartGridMap;
