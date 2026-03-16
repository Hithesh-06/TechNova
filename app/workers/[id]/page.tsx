"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useApp } from "@/hooks/useApp";
import { 
  ArrowLeft, Phone, MapPin, Calendar, Heart, Brain, 
  Activity, AlertTriangle, Scan, MoreVertical 
} from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import { mockWorkers, mockScans, mockAlerts, mockAttendance } from "@/lib/mockData";

export default function WorkerProfilePage() {
  const { t } = useApp();
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const worker = mockWorkers.find(w => w.id === id);
  const scans = mockScans.filter(s => s.worker_id === id).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  const alerts = mockAlerts.filter(a => a.worker_id === id);
  const attendance = mockAttendance.filter(a => a.worker_id === id);

  if (!worker) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Worker not found
      </div>
    );
  }

  // Format data for charts
  const healthTrendData = scans.map((s, i) => ({
    name: `Scan ${i + 1}`,
    score: 100 - s.risk_score, // Convert risk to health score (higher = better)
    type: s.scan_type
  }));

  return (
    <div className="page-enter max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Back button */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Directory
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 lg:col-span-1 border-t-4"
          style={{ 
            borderTopColor: worker.riskLevel === "LOW" ? "#22c55e" : worker.riskLevel === "MODERATE" ? "#f59e0b" : "#ef4444" 
          }}
        >
          <div className="text-center mb-6">
             <img 
               src={worker.avatar} 
               alt={worker.name}
               className="w-24 h-24 rounded-full bg-white/5 mx-auto mb-4 border-2 border-white/10"
             />
             <h2 className="text-2xl font-bold text-white mb-1">{worker.name}</h2>
             <span className={`px-3 py-1 rounded-full text-xs font-bold inline-block ${
                worker.riskLevel === "LOW" ? "bg-green-500/20 text-green-400" :
                worker.riskLevel === "MODERATE" ? "bg-amber-500/20 text-amber-400" :
                "bg-red-500/20 text-red-400"
              }`}>
                {worker.riskLevel} RISK PROFILE
              </span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <div className="text-xs text-gray-500">Location</div>
                <div className="font-medium text-white">{worker.workplace}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <div className="text-xs text-gray-500">Contact</div>
                <div className="font-medium text-white">{worker.phone}</div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <div className="text-xs text-gray-500">Age / ID</div>
                <div className="font-medium text-white">{worker.age} yrs • {worker.id}</div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">{scans.length}</div>
              <div className="text-xs text-gray-500">Total Scans</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{alerts.length}</div>
              <div className="text-xs text-gray-500">Risk Alerts</div>
            </div>
          </div>
        </motion.div>

        {/* Charts & Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Health Score Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-400" />
              {t.workers.healthTrend}
            </h3>
            <div className="h-[250px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                <LineChart data={healthTrendData} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff40" tick={{ fill: '#ffffff80', fontSize: 12 }} dy={10} axisLine={false} tickLine={false} />
                  <YAxis stroke="#ffffff40" tick={{ fill: '#ffffff80', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f0f2e', border: '1px solid #ffffff20', borderRadius: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    name="Health Score" 
                    stroke="#4f8fff" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: "#0f0f2e", strokeWidth: 2 }} 
                    activeDot={{ r: 6 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Scan History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Scan className="w-5 h-5 text-purple-400" />
                {t.workers.scanHistory}
              </h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {[...scans].reverse().map(scan => (
                  <div key={scan.id} className="glass p-3 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {scan.scan_type === "face" ? 
                        <Heart className="w-5 h-5 text-green-400" /> : 
                        <Brain className="w-5 h-5 text-purple-400" />
                      }
                      <div>
                        <div className="text-sm font-medium text-white capitalize">{scan.scan_type} Scan</div>
                        <div className="text-xs text-gray-500">{new Date(scan.timestamp).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      scan.risk_level === "LOW" ? "text-green-400 bg-green-500/10" :
                      scan.risk_level === "MODERATE" ? "text-amber-400 bg-amber-500/10" :
                      "text-red-400 bg-red-500/10"
                    }`}>
                      {scan.risk_level}
                    </span>
                  </div>
                ))}
                {scans.length === 0 && <p className="text-sm text-gray-500">No scans recorded yet.</p>}
              </div>
            </motion.div>

            {/* Alert History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                {t.workers.alertHistory}
              </h3>
               <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {[...alerts].reverse().map(alert => (
                  <div key={alert.id} className="border-l-2 border-red-500 pl-3 py-1">
                    <p className="text-sm text-white mb-1 line-clamp-2">{alert.alert_message}</p>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      <span>{new Date(alert.sent_at).toLocaleDateString()}</span>
                      <span className="text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded text-[10px] font-bold">HIGH RISK</span>
                    </div>
                  </div>
                ))}
                {alerts.length === 0 && (
                  <div className="h-24 flex items-center justify-center text-sm text-green-400 border border-green-500/20 bg-green-500/5 rounded-xl">
                    No high-risk alerts recorded.
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
