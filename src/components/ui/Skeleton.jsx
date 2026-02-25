import React from 'react';

const Skeleton = ({ className }) => (
    <div className={`animate-pulse bg-slate-200 dark:bg-slate-800 rounded-xl ${className}`}></div>
);

export const DashboardSkeleton = () => {
    return (
        <div className="space-y-6">
            <div className="w-48 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse mb-2"></div>
            <div className="w-64 h-4 bg-slate-200 dark:bg-slate-800 rounded-lg animate-pulse"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                    <Skeleton key={i} className="h-32 rounded-3xl" />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Skeleton className="lg:col-span-2 h-[400px] rounded-3xl" />
                <Skeleton className="h-[400px] rounded-3xl" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Skeleton className="h-[400px] rounded-3xl" />
                <Skeleton className="lg:col-span-2 h-[400px] rounded-3xl" />
            </div>
        </div>
    );
};

export default Skeleton;
