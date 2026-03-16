"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useApp } from "@/hooks/useApp";
import { Search, MapPin, Phone, Activity, ChevronRight, Target } from "lucide-react";
import { mockWorkers } from "@/lib/mockData";
import Image from "next/image";

export default function WorkersPage() {
  const { t } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"ALL" | "LOW" | "MODERATE" | "HIGH">("ALL");

  const filteredWorkers = mockWorkers.filter(w => {
    const matchesSearch = w.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          w.workplace.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "ALL" || w.riskLevel === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page-enter max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-['Space_Grotesk'] gradient-text mb-2">
            {t.workers.title}
          </h1>
          <p className="text-gray-400">Manage and monitor your workforce health profiles</p>
        </div>
        
        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder={t.workers.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-64 bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors appearance-none"
          >
            <option value="ALL">All Risk Levels</option>
            <option value="HIGH">High Risk</option>
            <option value="MODERATE">Moderate Risk</option>
            <option value="LOW">Low Risk</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkers.map((worker, i) => (
          <motion.div
            key={worker.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link href={`/workers/${worker.id}`} className="block">
              <div className="glass-card p-6 h-full flex flex-col group cursor-pointer hover:border-blue-500/30">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <img 
                      src={worker.avatar} 
                      alt={worker.name}
                      className="w-12 h-12 rounded-full bg-white/10"
                    />
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{worker.name}</h3>
                      <div className="text-xs text-gray-500">ID: {worker.id} • Age: {worker.age}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="truncate">{worker.workplace}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span>{worker.phone}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/5 mt-auto">
                    <div className="flex items-center gap-2">
                       <Target className="w-4 h-4 text-gray-500" />
                       <span className="text-xs text-gray-500">Score: <strong className="text-white">{worker.healthScore}</strong></span>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      worker.riskLevel === "LOW" ? "bg-green-500/20 text-green-400" :
                      worker.riskLevel === "MODERATE" ? "bg-amber-500/20 text-amber-400" :
                      "bg-red-500/20 text-red-400"
                    }`}>
                      {worker.riskLevel}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}

        {filteredWorkers.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500 glass rounded-2xl">
             <Search className="w-8 h-8 text-gray-600 mx-auto mb-3" />
             <p>No workers found matching your search criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
