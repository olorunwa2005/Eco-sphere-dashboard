import { motion } from 'framer-motion';
import { Sun, Wind, Droplets, Battery } from 'lucide-react';
import MetricCard from '../components/cards/MetricCard';
import MainChart from '../components/charts/MainChart';
import SourceCircle from '../components/charts/SourceCircle';
import SmartGridMap from '../components/ui/SmartGridMap';
import DeviceTable from '../components/table/DeviceTable';
import AlertPanel from '../components/ui/AlertPanel';
import { DashboardSkeleton } from '../components/ui/Skeleton';
import { metrics, deviceData } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
import { useEnergyData } from '../hooks/useEnergyData';

const Dashboard = () => {
    const { isDarkMode } = useTheme();
    const { data: chartData, loading, liveMetrics } = useEnergyData();

    if (loading) {
        return <DashboardSkeleton />;
    }

    return (
        <div className="space-y-6">
            {/* Welcome Message */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    System Overview
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                    Welcome back, Admin. <span className="text-eco-500 font-semibold italic">Energy systems are operating at {liveMetrics.efficiency}% efficiency.</span>
                </p>
            </motion.div>

            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {metrics.map((metric, idx) => (
                    <MetricCard key={idx} {...metric} index={idx} />
                ))}
            </div>

            {/* Main Analytics Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
                <div className="lg:col-span-2">
                    <MainChart data={chartData} isDarkMode={isDarkMode} />
                </div>
                <div>
                    <AlertPanel />
                </div>
            </div>

            {/* Grid Map & Infrastructure Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
                <div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass p-6 rounded-3xl h-full min-h-[220px] flex flex-col items-center justify-between"
                    >
                        <div className="w-full text-left mb-6">
                            <h3 className="text-lg font-bold dark:text-white">Energy Sources</h3>
                            <p className="text-sm text-slate-500">Breakdown by generation type</p>
                        </div>
                        <div className="grid grid-cols-2 gap-8 py-4">
                            <SourceCircle label="Solar" percentage={42} color="eco" icon={Sun} />
                            <SourceCircle label="Wind" percentage={28} color="electric" icon={Wind} />
                            <SourceCircle label="Hydro" percentage={18} color="eco" icon={Droplets} />
                            <SourceCircle label="Battery" percentage={12} color="electric" icon={Battery} />
                        </div>
                    </motion.div>
                </div>
                <div className="lg:col-span-2">
                    <SmartGridMap />
                </div>
            </div>

            {/* Device Monitoring Table */}
            <DeviceTable data={deviceData} />
        </div>
    );
};

export default Dashboard;
