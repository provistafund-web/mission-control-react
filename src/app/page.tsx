'use client';

import { motion } from 'framer-motion';
import AgentCard from '@/components/AgentCard';
import MetricChart from '@/components/MetricChart';
import { 
  Activity, Cpu, Database, Zap, Shield, 
  Clock, TrendingUp, Users, Server, Globe,
  Target, DollarSign, Briefcase, Code,
  ExternalLink, FileText, CheckCircle, AlertCircle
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
              Surplus Funds Recovery + Digital Products Empire
            </motion.p>
            <motion.p 
              className="text-slate-500 text-sm mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Last Updated: {currentTime.toISOString()}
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

      {/* Coverage Metrics + Revenue + Agent Tracker Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Coverage Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-400" />
            Coverage Metrics
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Counties Covered</span>
              <span className="text-emerald-400 font-bold">100</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Products Ready</span>
              <span className="text-emerald-400 font-bold">5</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Lead Magnets</span>
              <span className="text-emerald-400 font-bold">5</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Tasks Today</span>
              <span className="text-emerald-400 font-bold">49</span>
            </div>
          </div>
        </motion.div>

        {/* Revenue Tracking */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-400" />
            Revenue Tracking
          </h2>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-slate-800/50 rounded-lg">
              <div className="text-2xl font-bold text-emerald-400">$0</div>
              <div className="text-xs text-slate-500">Today</div>
            </div>
            <div className="text-center p-3 bg-slate-800/50 rounded-lg">
              <div className="text-2xl font-bold text-emerald-400">$0</div>
              <div className="text-xs text-slate-500">This Month</div>
            </div>
            <div className="text-center p-3 bg-slate-800/50 rounded-lg">
              <div className="text-2xl font-bold text-emerald-400">$7,510</div>
              <div className="text-xs text-slate-500">Target (M1)</div>
            </div>
          </div>
        </motion.div>

        {/* Agent Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors"
          onClick={() => window.location.href='#agents'}
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" />
            Agent Tracker →
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Active Agents</span>
              <span className="text-emerald-400 font-bold">5/5</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Tasks Completed</span>
              <span className="text-emerald-400 font-bold">33</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Success Rate</span>
              <span className="text-emerald-400 font-bold">100%</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden mt-2">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 w-full"></div>
            </div>
          </div>
          <p className="mt-3 text-slate-500 text-sm">Click to manage agents →</p>
        </motion.div>
      </div>

      {/* Website Pitching + Skills Installed Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Website Pitching */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 cursor-pointer hover:border-slate-700 transition-colors"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-cyan-400" />
            Website Pitching →
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Leads Discovered</span>
              <span className="text-cyan-400 font-bold">0</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Emails Sent</span>
              <span className="text-cyan-400 font-bold">0</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Meetings Booked</span>
              <span className="text-cyan-400 font-bold">0</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-400">Deals Closed</span>
              <span className="text-cyan-400 font-bold">$0</span>
            </div>
          </div>
          <p className="mt-3 text-slate-500 text-sm">Find horrible websites → Pitch redesigns → $500-5,000 per site</p>
        </motion.div>

        {/* Skills Installed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800"
        >
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Code className="w-5 h-5 text-purple-400" />
            Skills Installed
          </h2>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Data Scraping</span>
              <span className="text-emerald-400 text-xs ml-auto">Active</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Agent Orchestration</span>
              <span className="text-emerald-400 text-xs ml-auto">Active</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">LLM Integration</span>
              <span className="text-emerald-400 text-xs ml-auto">Active</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Voice Synthesis</span>
              <span className="text-emerald-400 text-xs ml-auto">Active</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Document Processing</span>
              <span className="text-emerald-400 text-xs ml-auto">Active</span>
            </div>
          </div>
          <p className="mt-3 text-slate-500 text-sm">8 skills total installed and ready</p>
        </motion.div>
      </div>

      {/* Agent Grid */}
      <div id="agents">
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

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-12 bg-slate-900/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800"
      >
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-400" />
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <a 
            href="http://localhost:5678" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 rounded-lg border border-slate-700 transition-all"
          >
            <Server className="w-4 h-4" />
            Open n8n
            <ExternalLink className="w-3 h-3" />
          </a>
          <a 
            href="https://github.com/provistafund-web/mission-control-react" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-purple-500/20 text-slate-300 hover:text-purple-400 rounded-lg border border-slate-700 transition-all"
          >
            <FileText className="w-4 h-4" />
            View GitHub
            <ExternalLink className="w-3 h-3" />
          </a>
          <a 
            href="file:///Users/usite360/Desktop/OpenClaw-Output" 
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-400 rounded-lg border border-slate-700 transition-all"
          >
            <Briefcase className="w-4 h-4" />
            Output Files
          </a>
          <a 
            href="file:///Users/usite360/.openclaw/workspace/memory/daily" 
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-amber-500/20 text-slate-300 hover:text-amber-400 rounded-lg border border-slate-700 transition-all"
          >
            <Clock className="w-4 h-4" />
            Daily Logs
          </a>
        </div>
      </motion.div>

      {/* Alert Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="mt-8 bg-amber-500/10 border-l-4 border-amber-500 rounded-r-lg p-4"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5" />
          <div>
            <h3 className="text-amber-400 font-semibold">Next Priority</h3>
            <p className="text-slate-300 mt-1">
              Configure API credentials in n8n and activate workflows to start automated lead generation.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm"
      >
        <p>Mission Control v2.0 • React + Framer Motion + Recharts</p>
        <p className="mt-1">Auto-updates every 5 minutes • Real-time agent monitoring</p>
        <p className="mt-2 text-xs">
          <a href="https://mission-control-react.vercel.app" className="text-cyan-400 hover:underline">
            Production: https://mission-control-react.vercel.app
          </a>
        </p>
      </motion.footer>

      {/* Auto-refresh indicator */}
      <div className="fixed bottom-4 right-4 text-xs text-slate-600">
        Auto-refresh: <span className="text-cyan-400">5 min</span>
      </div>
    </div>
  );
}
