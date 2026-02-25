import React from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Leaf,
    Zap,
    Wind,
    Battery,
    Activity,
    Settings,
    Bell,
    ChevronLeft,
    ChevronRight,
    Sun,
    Map
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const SidebarItem = ({ icon: Icon, label, path, isOpen }) => (
    <NavLink
        to={path}
        aria-label={label}
        className={({ isActive }) => `
      w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300
      ${isActive
                ? 'bg-eco-500 text-white shadow-lg shadow-eco-500/30'
                : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }
    `}
    >
        <Icon size={20} className="flex-shrink-0" />
        {isOpen && (
            <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-medium whitespace-nowrap"
            >
                {label}
            </motion.span>
        )}
    </NavLink>
);

const Sidebar = ({ isOpen, setIsOpen }) => {
    const { isDarkMode } = useTheme();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Overview', path: '/' },
        { icon: Zap, label: 'Smart Grid', path: '/smart-grid' },
        { icon: Sun, label: 'Solar Farm', path: '/solar' },
        { icon: Wind, label: 'Wind Farms', path: '/wind' },
        { icon: Battery, label: 'Battery Storage', path: '/battery' },
        { icon: Map, label: 'Grid Map', path: '/grid' },
        { icon: Activity, label: 'Node Monitoring', path: '/nodes' },
        { icon: Bell, label: 'Alerts', path: '/alerts' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <motion.aside
            initial={false}
            animate={{ width: isOpen ? 260 : 80 }}
            className="glass h-screen flex flex-col z-50 relative transition-all duration-300"
        >
            {/* Logo */}
            <Link to="/" className="p-6 flex items-center gap-3">
                <div className="bg-eco-500 p-2 rounded-xl text-white shadow-lg">
                    <Leaf size={24} />
                </div>
                {isOpen && (
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xl font-bold bg-gradient-to-r from-eco-500 to-electric-500 bg-clip-text text-transparent"
                    >
                        EcoSphere
                    </motion.span>
                )}
            </Link>

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="absolute -right-3 top-20 bg-eco-500 text-white p-1 rounded-full shadow-lg border-2 border-white dark:border-slate-900 transition-transform hover:scale-110"
            >
                {isOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>

            {/* Nav Items */}
            <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto no-scrollbar">
                {menuItems.map((item, index) => (
                    <SidebarItem key={index} {...item} isOpen={isOpen} />
                ))}
            </nav>

            {/* Bottom Profile / Info */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                <div className={`flex items-center gap-3 p-2 rounded-xl dark:bg-slate-800/50 ${!isOpen && 'justify-center'}`}>
                    <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden flex-shrink-0">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" />
                    </div>
                    {isOpen && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">Admin User</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">System Manager</p>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.aside>
    );
};

export default Sidebar;
