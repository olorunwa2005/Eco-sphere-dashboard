export const generateUsageData = () => {
  const data = [];
  const hours = 24;
  for (let i = 0; i < hours; i++) {
    data.push({
      time: `${i}:00`,
      generation: Math.floor(Math.random() * (100 - 60) + 60),
      consumption: Math.floor(Math.random() * (80 - 40) + 40),
    });
  }
  return data;
};

export const metrics = [
  {
    title: 'Total Energy Generated',
    value: '842.5',
    unit: 'kWh',
    trend: '+12.5%',
    isUp: true,
    icon: 'zap',
    color: 'eco'
  },
  {
    title: 'Current Consumption',
    value: '421.2',
    unit: 'kWh',
    trend: '-3.2%',
    isUp: false,
    icon: 'activity',
    color: 'electric'
  },
  {
    title: 'Carbon Saved',
    value: '12.8',
    unit: 'tons',
    trend: '+8.1%',
    isUp: true,
    icon: 'leaf',
    color: 'eco'
  },
  {
    title: 'Battery Level',
    value: '94',
    unit: '%',
    trend: '+2.4%',
    isUp: true,
    icon: 'battery',
    color: 'electric'
  }
];

export const secondaryMetrics = {
  efficiency: 94,
  activeNodes: 128,
  uptime: '99.99%',
  lastIncident: 'None'
};

export const deviceData = [
  { id: 1, name: 'Solar Array Alpha', status: 'Online', output: '45.2 kW', location: 'Sector A', type: 'Solar' },
  { id: 2, name: 'Wind Turbine 04', status: 'Online', output: '12.8 kW', location: 'Sector B', type: 'Wind' },
  { id: 3, name: 'Battery Bank 2', status: 'Charging', output: '8.4 kW', location: 'Core', type: 'Battery' },
  { id: 4, name: 'Hydro Station 1', status: 'Offline', output: '0.0 kW', location: 'North Riv', type: 'Hydro' },
  { id: 5, name: 'Solar Array Beta', status: 'Online', output: '38.1 kW', location: 'Sector A', type: 'Solar' },
];
