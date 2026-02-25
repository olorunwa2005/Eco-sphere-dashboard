import { useState, useEffect } from 'react';
import { generateUsageData } from '../data/mockData';

export const useEnergyData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial fetch
    const timer = setTimeout(() => {
      setData(generateUsageData());
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return { data, loading };
};
