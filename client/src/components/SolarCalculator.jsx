import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const SolarCalculator = () => {
  const [sunHours, setSunHours] = useState(5);
  const [panelWattage, setPanelWattage] = useState(100);
  const [panelCount, setPanelCount] = useState(1);
  const [applianceWattage, setApplianceWattage] = useState(50);
  const [applianceHours, setApplianceHours] = useState(4);

  const data = useMemo(() => {
    const totalPanelWattage = panelWattage * panelCount;
    const energyGenerated = totalPanelWattage * sunHours;
    const energyConsumed = applianceWattage * applianceHours;

    return [
      { name: 'Energy', Generated: energyGenerated, Consumed: energyConsumed },
    ];
  }, [sunHours, panelWattage, panelCount, applianceWattage, applianceHours]);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Solar Calculator</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Daily Sun Hours</label>
            <input
              type="range"
              min="1"
              max="24"
              value={sunHours}
              onChange={(e) => setSunHours(e.target.value)}
              className="w-full"
            />
            <span>{sunHours} hours</span>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Panel Wattage (W)</label>
            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={panelWattage}
              onChange={(e) => setPanelWattage(e.target.value)}
              className="w-full"
            />
            <span>{panelWattage} W</span>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Number of Panels</label>
            <input
              type="range"
              min="1"
              max="10"
              value={panelCount}
              onChange={(e) => setPanelCount(e.target.value)}
              className="w-full"
            />
            <span>{panelCount}</span>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Appliance Consumption (W)</label>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={applianceWattage}
              onChange={(e) => setApplianceWattage(e.target.value)}
              className="w-full"
            />
            <span>{applianceWattage} W</span>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Appliance Runtime (hours)</label>
            <input
              type="range"
              min="1"
              max="24"
              value={applianceHours}
              onChange={(e) => setApplianceHours(e.target.value)}
              className="w-full"
            />
            <span>{applianceHours} hours</span>
          </div>
        </div>
        <div>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Generated" fill="#8884d8" />
              <Bar dataKey="Consumed" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default SolarCalculator;
