'use client';

import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { useEffect, useState } from 'react';
import { Activity, TrendingUp } from 'lucide-react';

interface DataPoint {
  time: string;
  value: number;
  agents: number;
}

export default function MetricChart() {
  const [data, setData] = useState<DataPoint[]>([]);
  const [isLive, setIsLive] = useState(true);

  // Simulate real-time data
  useEffect(() => {
    // Initial data
    const initialData = Array.from({ length: 10 }, (_, i) => ({
      time: new Date(Date.now() - (9 - i) * 60000).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      value: Math.floor(Math.random() * 30) + 50,
      agents: Math.floor(Math.random() * 3) + 3
    }));
    setData(initialData);

    const interval = setInterval(() => {
      if (isLive) {
        setData(prev => {
          const newPoint = {
            time: new Date().toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit' 
            }),
            value: Math.floor(Math.random() * 30) + 50,
            agents: Math.floor(Math.random() * 3) + 3
          };
          return [...prev.slice(-19), newPoint];
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800"
    >
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/20 rounded-lg">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Real-Time Activity</h3>
            <p className="text-sm text-slate-400">Agent performance over time</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all
              ${isLive 
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                : 'bg-slate-700 text-slate-400 border border-slate-600'}
            `}
          >
            <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
            {isLive ? 'LIVE' : 'PAUSED'}
          </button>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorAgents" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            
            <XAxis 
              dataKey="time" 
              stroke="#475569"
              tick={{ fill: '#475569', fontSize: 12 }}
              tickLine={false}
            />
            
            <YAxis 
              stroke="#475569"
              tick={{ fill: '#475569', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
            />
            
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #334155',
                borderRadius: '8px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
              }}
              labelStyle={{ color: '#94a3b8' }}
              itemStyle={{ color: '#e0e0e0' }}
            />
            
            <Area
              type="monotone"
              dataKey="value"
              name="Tasks/min"
              stroke="#00d4ff"
              strokeWidth={2}
              fill="url(#colorValue)"
              animationDuration={1000}
            />
            
            <Area
              type="monotone"
              dataKey="agents"
              name="Active Agents"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#colorAgents)"
              animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-800">
        <div className="text-center">
          <p className="text-2xl font-bold text-cyan-400">{data[data.length - 1]?.value || 0}</p>
          <p className="text-xs text-slate-500">Current Load</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-emerald-400">{data[data.length - 1]?.agents || 0}</p>
          <p className="text-xs text-slate-500">Active Agents</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-purple-400">99.9%</p>
          <p className="text-xs text-slate-500">Uptime</p>
        </div>
      </div>
    </motion.div>
  );
}
