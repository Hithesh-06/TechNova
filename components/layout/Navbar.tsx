"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/hooks/useApp";
import {
  Home, Activity, Users, Bell, UserCircle, Menu, X,
  Heart, Languages, Wifi, WifiOff, Scan
} from "lucide-react";

const navLinks = [
  { href: "/", icon: Home, labelKey: "home" as const },
  { href: "/dashboard", icon: Activity, labelKey: "dashboard" as const },
  { href: "/scanner", icon: Scan, labelKey: "scanner" as const },
  { href: "/workers", icon: Users, labelKey: "workers" as const },
];

export default function Navbar() {
  const { language, setLanguage, t, lowDataMode, toggleLowDataMode } = useApp();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const langOptions = [
    { code: "en" as const, label: "EN" },
    { code: "hi" as const, label: "हि" },
    { code: "ta" as const, label: "த" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Heart className="w-8 h-8 text-blue-400 group-hover:text-purple-400 transition-colors" />
                <div className="absolute inset-0 bg-blue-400/20 blur-lg rounded-full" />
              </div>
              <span className="text-xl font-bold font-['Space_Grotesk'] gradient-text">
                AarogyaAI
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-blue-500/15 text-blue-400 border border-blue-500/30"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {t.nav[link.labelKey]}
                  </Link>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="hidden md:flex items-center gap-3">
              {/* Language Switcher */}
              <div className="flex items-center gap-1 glass rounded-lg px-2 py-1">
                <Languages className="w-4 h-4 text-gray-400" />
                {langOptions.map(opt => (
                  <button
                    key={opt.code}
                    onClick={() => setLanguage(opt.code)}
                    className={`px-2 py-1 rounded-md text-xs font-bold transition-all ${
                      language === opt.code
                        ? "bg-blue-500/20 text-blue-400"
                        : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Low Data Mode */}
              <button
                onClick={toggleLowDataMode}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  lowDataMode
                    ? "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                    : "glass text-gray-400 hover:text-white"
                }`}
              >
                {lowDataMode ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
                {t.accessibility.lowDataMode}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-400 hover:text-white"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 pt-16 md:hidden"
          >
            <div className="absolute inset-0 bg-black/80" onClick={() => setMobileOpen(false)} />
            <div className="relative glass-strong m-4 rounded-2xl p-6 space-y-4">
              {navLinks.map(link => {
                const Icon = link.icon;
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? "bg-blue-500/15 text-blue-400"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {t.nav[link.labelKey]}
                  </Link>
                );
              })}
              <hr className="border-white/10" />
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-gray-400" />
                {langOptions.map(opt => (
                  <button
                    key={opt.code}
                    onClick={() => setLanguage(opt.code)}
                    className={`px-3 py-1.5 rounded-md text-sm font-bold ${
                      language === opt.code ? "bg-blue-500/20 text-blue-400" : "text-gray-500"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                onClick={toggleLowDataMode}
                className={`w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium ${
                  lowDataMode ? "bg-amber-500/15 text-amber-400" : "text-gray-400"
                }`}
              >
                {lowDataMode ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
                {t.accessibility.lowDataMode}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
