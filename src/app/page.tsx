'use client';

import { motion } from 'framer-motion';
import AgentCard from '@/components/AgentCard';
import MetricChart from '@/components/MetricChart';
import { 
  Activity, Cpu, Database, Zap, Shield, 
  Clock, TrendingUp, Users, Server 
} from 'lucide-react';
import { useState, useEffect } from 'react';

const agents = [
  {
    id: '1',
    name: 'Researcher',
    role: 'Data Collection',
    status: 'active' as const,
    tasksCompleted: 12,
    currentTask: 'Scraping county data from 100 sources...',
    successRate: 100,
    lastActive: '2 min ago'
  },
  {
    id: '2',
    name: 'Analyst',
    role: 'Data Analysis',
    status: 'active' as const,
    tasksCompleted: 8,
    currentTask: 'Processing surplus records...',
    successRate: 100,
    lastActive: '1 min ago'
  },
  {
    id: '3',
    name: 'Writer',
    role: 'Content Creation',
    status: 'active' as const,
    tasksCompleted: 5,
    currentTask: 'Writing email sequences...',
    successRate: 100,
    lastActive: '30 sec ago'
  },
  {
    id: '4',
    name: 'Coder',
    role: 'Development',
    status: 'active' as const,
    tasksCompleted: 6,
    currentTask: 'Optimizing n8n workflows...',
    successRate: 100,
    lastActive: 'Just now'
  },
  {
    id: '5',
    name: 'Reviewer',
    role: 'Quality Review',
    status: 'idle' as const,
    tasksCompleted: 2,
    currentTask: 'Waiting for tasks...',
    successRate: 100,
    lastActive: '5 min ago'
  }
];

const stats = [
  { 
    label: 'Active Agents', 
    value: '5/5', 
    color: 'text-emerald-400',
    icon: Users,
    bgColor: 'bg-emerald-500/20'
  },
  { 
    label: 'Tasks Completed', 
    value: '33', 
    color: 'text-cyan-400',
    icon: Activity,
    bgColor: 'bg-cyan-500/20'
  },
  { 
    label: 'Success Rate', 
    value: '100%', 
    color: 'text-purple-400',
    icon: TrendingUp,
    bgColor: 'bg-purple-500/20'
  },
  { 
    label: 'Uptime', 
    value: '99.9%', 
    color: 'text-amber-400',
    icon: Clock,
    bgColor: 'bg-amber-500/20'
  }
];

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex justify-between items-start">
          <div>
            <motion.h1 
              className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Mission Control
            </motion.h1>
            <motion.p 
              className="text-slate-400 mt-2 text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Real-time agent monitoring & control center
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-right"
          >
            <div className="text-3xl font-mono text-cyan-400">
              {currentTime.toLocaleTimeString('en-US', { hour12: true })}
            </div>
            <div className="text-sm text-slate-500">
              {currentTime.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
            <div className="text-xs text-slate-600 mt-1">EDT (UTC-0400)</div>
          </motion.div>
        </div>
      </motion.header>

      {/* System Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-4 mb-8 overflow-x-auto pb-2"
      >
        {[
          { icon: Server, label: 'n8n', status: 'Running', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
          { icon: Database, label: 'RAG', status: '15 docs', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
          { icon: Cpu, label: 'Workflows', status: '5 active', color: 'text-purple-400', bg: 'bg-purple-500/20' },
          { icon: Shield, label: 'Monitor', status: 'Active', color: 'text-amber-400', bg: 'bg-amber-500/20' },
          { icon: Zap, label: 'Dashboard', status: 'Live', color: 'text-pink-400', bg: 'bg-pink-500/20' },
        ].map((service, i) => (
          <motion.div
            key={service.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className="flex items-center gap-3 bg-slate-900/50 backdrop-blur-sm rounded-full px-4 py-2 border border-slate-800 whitespace-nowrap"
          >
            <div className={`p-1.5 rounded-full ${service.bg}`}>
              <service.icon className={`w-4 h-4 ${service.color}`} />
            </div>
            <div>
              <div className="text-xs text-slate-500">{service.label}</div>
              <div className={`text-sm font-medium ${service.color}`}>{service.status}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            whileHover={{ scale: 1.02, y: -2 }}
            className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-slate-400 text-sm">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Chart */}
      <div className="mb-8">
        <MetricChart />
      </div>

      {/* Agent Grid */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <motion.h2 
            className="text-2xl font-semibold text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Agent Status
          </motion.h2>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg border border-cyan-500/30 hover:bg-cyan-500/30 transition-colors"
          >
            <Activity className="w-4 h-4" />
            View All
          </motion.button>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {agents.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <AgentCard agent={agent} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm"
      >
        <p>Mission Control v2.0 • React + Framer Motion + Recharts</p>
        <p className="mt-1">Auto-updates every 5 minutes • Real-time agent monitoring</p>
      </motion.footer>
    </div>
  );
}
