import { Search, Bell, Moon, Sun, User, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { motion } from 'framer-motion';

const Navbar = ({ isSidebarOpen, toggleMobileSidebar }) => {
    const { isDarkMode, toggleTheme } = useTheme();
    const { addToast } = useToast();

    const handleExport = () => {
        addToast('Generating energy report...', 'info');
        setTimeout(() => {
            addToast('Report saved to downloads folder', 'success');
        }, 2000);
    };

    return (
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md z-40">
            {/* Mobile toggle button */}
            <button
                onClick={toggleMobileSidebar}
                className="p-2 mr-2 text-slate-500 dark:text-slate-400 md:hidden"
            >
                <Menu size={20} />
            </button>

            {/* Search Bar */}
            <div className="flex-1 max-w-md hidden md:block">
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-eco-500 transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search systems..."
                        className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-eco-500/50 transition-all outline-none"
                    />
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
                {/* Export Button */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    onClick={handleExport}
                    className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-eco-500/10 text-eco-500 text-xs font-bold hover:bg-eco-500 hover:text-white transition-all"
                >
                    Export Data
                </motion.button>
                {/* Theme Toggle */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleTheme}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-eco-500 dark:hover:text-eco-400 transition-all"
                >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </motion.button>

                {/* Notifications */}
                <div className="relative">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-eco-500 transition-all"
                    >
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                    </motion.button>
                </div>

                {/* Divider */}
                <div className="w-px h-6 bg-slate-200 dark:border-slate-800 mx-2"></div>

                {/* Profile */}
                <button className="flex items-center gap-2 p-1 pl-2 pr-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:ring-2 hover:ring-eco-500/30 transition-all">
                    <span className="text-sm font-medium hidden sm:block px-1">EcoAdmin</span>
                    <div className="w-8 h-8 rounded-full bg-eco-500 flex items-center justify-center text-white">
                        <User size={18} />
                    </div>
                </button>
            </div>
        </header>
    );
};

export default Navbar;
