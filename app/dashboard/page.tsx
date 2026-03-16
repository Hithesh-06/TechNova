"use client";

import React from "react";
import { motion } from "framer-motion";
import { useApp } from "@/hooks/useApp";
import Link from "next/link";
import {
  Users, AlertTriangle, Brain, Heart, Activity, 
  MapPin, Clock, Calendar, ChevronRight, CheckCircle2
} from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis
} from "recharts";
import {
  getDashboardStats, getRiskTrendData, getRiskDistribution, getHeatmapData, mockAlerts
} from "@/lib/mockData";

export default function DashboardPage() {
  const { t } = useApp();
  
  const stats = getDashboardStats();
  const trendData = getRiskTrendData();
  const pieData = getRiskDistribution();
  // We'll format the heatmap data for a simple visual grid instead of a complex chart
  const heatmapData = getHeatmapData();

  const COLORS = ['#22c55e', '#f59e0b', '#ef4444'];

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold font-['Space_Grotesk'] gradient-text mb-2">
          {t.dashboard.title}
        </h1>
        <p className="text-gray-400">Real-time monitoring of workforce health trends and risk analytics</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: t.dashboard.totalScanned, value: stats.totalScannedToday, icon: Users, color: "text-blue-400" },
          { label: t.dashboard.riskAlerts, value: stats.riskAlerts, icon: AlertTriangle, color: "text-red-400" },
          { label: t.dashboard.mentalHealth, value: stats.mentalHealthIndex + "%", icon: Brain, color: "text-purple-400" },
          { label: t.dashboard.physicalHealth, value: stats.physicalHealthIndex + "%", icon: Heart, color: "text-green-400" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400 font-medium mb-1">{stat.label}</p>
                  <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                  <Icon className="w-5 h-5 cursor-pointer" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">{t.dashboard.riskTrends}</h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="day" stroke="#ffffff40" tick={{ fill: '#ffffff80', fontSize: 12 }} dy={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#ffffff40" tick={{ fill: '#ffffff80', fontSize: 12 }} dx={-10} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f0f2e', border: '1px solid #ffffff20', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="low" name="Low Risk" stroke="#22c55e" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="moderate" name="Moderate Risk" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="high" name="High Risk" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Risk Distribution Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 flex flex-col"
        >
          <h3 className="text-lg font-bold text-white mb-2">{t.dashboard.riskDistribution}</h3>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f0f2e', border: '1px solid #ffffff20', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Label for Pie Chart */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold text-white">{stats.workplaceHealthIndex}</span>
              <span className="text-xs text-gray-400">Health Index</span>
            </div>
          </div>
          
          {/* Custom Legend */}
          <div className="mt-4 space-y-2">
            {pieData.map((entry, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.fill }} />
                  <span className="text-gray-300">{entry.name}</span>
                </div>
                <span className="font-bold text-white">{entry.value} workers</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Custom Heatmap Visualization (CSS Grid) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">{t.dashboard.heatmap}</h3>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-green-500"></div> Low</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-amber-500"></div> Med</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-red-500"></div> High</div>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <div className="min-w-[500px]">
              {/* Header row */}
              <div className="flex mb-2">
                <div className="w-24 text-xs font-medium text-gray-500">Worker</div>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
                  <div key={day} className="flex-1 text-center text-xs font-medium text-gray-500">{day}</div>
                ))}
              </div>
              
              {/* Data rows */}
              <div className="space-y-2">
                {heatmapData.map((row, i) => (
                  <div key={i} className="flex items-center">
                    <div className="w-24 text-sm font-medium text-gray-300 truncate pr-2">{row.worker}</div>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => {
                      const val = (row as any)[day] as number;
                      // Determine color based on risk value (0-100)
                      let colorClass = "bg-green-500/20 hover:bg-green-500/40 border-green-500/30";
                      if (val > 70) colorClass = "bg-red-500/40 hover:bg-red-500/60 border-red-500/50";
                      else if (val > 40) colorClass = "bg-amber-500/30 hover:bg-amber-500/50 border-amber-500/40";
                      
                      return (
                         <div key={day} className="flex-1 px-1">
                          <div 
                            className={`h-8 rounded-[4px] border ${colorClass} heatmap-cell cursor-pointer relative group`}
                          >
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="text-[10px] font-bold text-white">{val}</span>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Alerts List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">{t.dashboard.recentAlerts}</h3>
            <Link href="/alerts" className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="flex-1 space-y-3 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
            {mockAlerts.slice(0, 5).map((alert, i) => (
              <div key={i} className="glass border-l-4 border-l-red-500 p-4 rounded-xl flex flex-col sm:flex-row gap-3 sm:items-center justify-between hover:bg-white/5 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-500/10 rounded-lg shrink-0 mt-0.5">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{alert.worker_name} <span className="text-xs font-normal text-gray-500">ID: {alert.worker_id}</span></h4>
                    <p className="text-xs text-red-300 line-clamp-1">{alert.alert_message}</p>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0 ml-11 sm:ml-0">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 mb-1">
                    HIGH RISK
                  </span>
                  <span className="text-[10px] text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(alert.sent_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            
            {mockAlerts.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-2">
                <CheckCircle2 className="w-8 h-8 text-green-500/50" />
                <p>No recent alerts actively fired.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
