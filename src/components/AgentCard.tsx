'use client';

import { motion } from 'framer-motion';
import { Activity, Pause, Play, RotateCcw, Terminal, Cpu, Database } from 'lucide-react';

interface Agent {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'idle' | 'stopped';
  tasksCompleted: number;
  currentTask: string;
  successRate: number;
  lastActive: string;
}

interface AgentCardProps {
  agent: Agent;
  onClick?: () => void;
}

export default function AgentCard({ agent, onClick }: AgentCardProps) {
  const isActive = agent.status === 'active';
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300 }}
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-xl p-6 cursor-pointer
        ${isActive 
          ? 'bg-gradient-to-br from-emerald-900/50 to-slate-900 border-l-4 border-emerald-500' 
          : 'bg-gradient-to-br from-amber-900/30 to-slate-900 border-l-4 border-amber-500'}
        backdrop-blur-sm shadow-xl hover:shadow-2xl transition-shadow
      `}
    >
      {/* Animated background glow */}
      {isActive && (
        <motion.div
          className="absolute inset-0 bg-emerald-500/10"
          animate={{ 
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        />
      )}

      <div className="relative z-10">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <motion.h3 
              className="text-xl font-bold text-white"
              layoutId={`agent-name-${agent.id}`}
            >
              {agent.name}
            </motion.h3>
            <p className="text-slate-400 text-sm">{agent.role}</p>
          </div>
          
          <StatusBadge status={agent.status} />
        </div>

        {/* Metrics */}
        <div className="space-y-3 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Tasks Completed</span>
            <motion.span 
              className="text-emerald-400 font-mono font-bold"
              key={agent.tasksCompleted}
              initial={{ scale: 1.5, color: '#00ff88' }}
              animate={{ scale: 1, color: '#34d399' }}
            >
              {agent.tasksCompleted}
            </motion.span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Success Rate</span>
            <span className="text-white font-mono">{agent.successRate}%</span>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
              initial={{ width: 0 }}
              animate={{ width: `${agent.successRate}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Current Task */}
        <div className="bg-slate-800/50 rounded-lg p-3 mb-4">
          <p className="text-xs text-slate-500 mb-1">Current Task</p>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <p className="text-sm text-slate-300 truncate">{agent.currentTask}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <ActionButton icon={Play} label="Start" variant="primary" />
          <ActionButton icon={Pause} label="Pause" variant="secondary" />
          <ActionButton icon={RotateCcw} label="Restart" variant="secondary" />
        </div>
      </div>
    </motion.div>
  );
}

// Status Badge Component
function StatusBadge({ status }: { status: string }) {
  const colors = {
    active: 'bg-emerald-500 text-emerald-100',
    idle: 'bg-amber-500 text-amber-100',
    stopped: 'bg-red-500 text-red-100'
  };

  return (
    <motion.div
      className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[status as keyof typeof colors]}`}
      animate={status === 'active' ? {
        boxShadow: [
          '0 0 0 0 rgba(16, 185, 129, 0.4)',
          '0 0 0 10px rgba(16, 185, 129, 0)'
        ]
      } : {}}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
      {status.toUpperCase()}
    </motion.div>
  );
}

// Action Button Component
function ActionButton({ 
  icon: Icon, 
  label, 
  variant 
}: { 
  icon: React.ElementType, 
  label: string, 
  variant: 'primary' | 'secondary' 
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={(e) => e.stopPropagation()}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
        ${variant === 'primary' 
          ? 'bg-cyan-500 text-white hover:bg-cyan-400' 
          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}
        transition-colors
      `}
    >
      <Icon className="w-4 h-4" />
      {label}
    </motion.button>
  );
}
