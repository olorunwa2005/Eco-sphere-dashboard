import React from 'react';
import { motion } from 'framer-motion';
import { MoreVertical, Search, Filter } from 'lucide-react';

const DeviceTable = ({ data }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6 rounded-3xl overflow-hidden"
        >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h3 className="text-lg font-bold dark:text-white">Active Node Monitoring</h3>
                <div className="flex gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Filter nodes..."
                            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs outline-none focus:ring-1 focus:ring-eco-500"
                        />
                    </div>
                    <button className="p-2 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-500 hover:text-eco-500 transition-colors">
                        <Filter size={18} />
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                            <th className="pb-4 font-medium px-2">Device Name</th>
                            <th className="pb-4 font-medium">Status</th>
                            <th className="pb-4 font-medium text-right">Output</th>
                            <th className="pb-4 font-medium">Location</th>
                            <th className="pb-4 font-medium text-right px-2">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {data.map((item, idx) => (
                            <motion.tr
                                key={item.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="group border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                            >
                                <td className="py-4 px-2">
                                    <span className="font-semibold text-slate-700 dark:text-slate-200">{item.name}</span>
                                </td>
                                <td className="py-4">
                                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${item.status === 'Online'
                                            ? 'bg-eco-500/10 text-eco-500'
                                            : item.status === 'Charging'
                                                ? 'bg-electric-500/10 text-electric-500'
                                                : 'bg-red-500/10 text-red-500'
                                        }`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="py-4 text-right font-mono text-slate-600 dark:text-slate-400">{item.output}</td>
                                <td className="py-4 text-slate-500 dark:text-slate-400">{item.location}</td>
                                <td className="py-4 text-right px-2">
                                    <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors text-slate-400">
                                        <MoreVertical size={16} />
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
};

export default DeviceTable;
