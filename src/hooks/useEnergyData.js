import { useState, useEffect } from 'react';
import { generateUsageData } from '../data/mockData';

export const useEnergyData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [liveMetrics, setLiveMetrics] = useState({
    efficiency: 94,
    activeNodes: 128,
  });

  useEffect(() => {
    // Simulate initial fetch
    const timer = setTimeout(() => {
      setData(generateUsageData());
      setLoading(false);
    }, 1000);

    // Simulate real-time streaming updates
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        efficiency: Number((prev.efficiency + (Math.random() * 0.4 - 0.2)).toFixed(1)),
        activeNodes: prev.activeNodes + (Math.random() > 0.8 ? 1 : Math.random() < 0.2 ? -1 : 0),
      }));
      
      // Update chart data slightly
      setData(prev => {
        if (prev.length === 0) return prev;
        const last = { ...prev[prev.length - 1] };
        last.generation += Math.floor(Math.random() * 4 - 2);
        last.consumption += Math.floor(Math.random() * 4 - 2);
        return [...prev.slice(0, -1), last];
      });
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return { data, loading, liveMetrics };
};
