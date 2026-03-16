"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useApp } from "@/hooks/useApp";
import {
  Heart, Camera, Mic, BarChart3, Bell, Shield, Wifi,
  ArrowRight, Users, Activity, AlertTriangle, CheckCircle2,
  Scan, Brain, Eye, ChevronRight
} from "lucide-react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function HeroSection() {
  const { t, lowDataMode } = useApp();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background Effects */}
      {!lowDataMode && (
        <>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
            <div className="absolute inset-0 border border-blue-500/10 rounded-full animate-pulse-ring" />
            <div className="absolute inset-8 border border-purple-500/10 rounded-full animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
            <div className="absolute inset-16 border border-green-500/10 rounded-full animate-pulse-ring" style={{ animationDelay: "1s" }} />
          </div>
        </>
      )}

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-300 mb-8">
            <Shield className="w-4 h-4" />
            <span>AI-Powered Workplace Health Intelligence</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-['Space_Grotesk'] mb-6 leading-tight">
            <span className="gradient-text">{t.hero.title}</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-300/80 font-medium mb-4 font-['Space_Grotesk']">
            {t.hero.subtitle}
          </p>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/scanner" className="btn-primary flex items-center gap-2 justify-center text-lg px-8 py-4">
              <Scan className="w-5 h-5" />
              {t.hero.cta}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/dashboard" className="btn-secondary flex items-center gap-2 justify-center text-lg px-8 py-4">
              {t.hero.learnMore}
            </Link>
          </div>
        </motion.div>

        {/* Floating Stats Preview */}
        {!lowDataMode && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { icon: Users, value: 15000, suffix: "+", label: t.stats.workersScanned, color: "text-blue-400" },
              { icon: AlertTriangle, value: 2400, suffix: "+", label: t.stats.risksDetected, color: "text-amber-400" },
              { icon: Bell, value: 890, suffix: "+", label: t.stats.alertsSent, color: "text-red-400" },
              { icon: CheckCircle2, value: 94, suffix: "%", label: t.stats.accuracy, color: "text-green-400" },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="glass-card p-4 text-center"
                >
                  <Icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                  <div className={`text-2xl font-bold ${stat.color}`}>
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}

function StatsSection() {
  const { t } = useApp();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-card p-10 md:p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-amber-500/5" />
          <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto mb-6" />
          <p className="text-2xl md:text-4xl font-bold gradient-text font-['Space_Grotesk'] leading-snug">
            {t.stats.ruralStat}
          </p>
          <p className="text-gray-400 mt-4 text-lg">
            AarogyaAI bridges this gap with AI-powered passive health screening
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function WorkflowSection() {
  const { t, lowDataMode } = useApp();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    { icon: Users, title: t.workflow.step1, desc: t.workflow.step1Desc, color: "from-blue-500 to-blue-600" },
    { icon: Scan, title: t.workflow.step2, desc: t.workflow.step2Desc, color: "from-purple-500 to-purple-600" },
    { icon: Brain, title: t.workflow.step3, desc: t.workflow.step3Desc, color: "from-amber-500 to-amber-600" },
    { icon: Bell, title: t.workflow.step4, desc: t.workflow.step4Desc, color: "from-green-500 to-green-600" },
  ];

  return (
    <section ref={ref} className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-5xl font-bold text-center mb-16 font-['Space_Grotesk'] gradient-text"
        >
          {t.workflow.title}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          {/* Connecting Line */}
          {!lowDataMode && (
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-green-500/30 -translate-y-1/2 z-0" />
          )}

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15 }}
                className="relative z-10"
              >
                <div className="glass-card p-6 text-center h-full">
                  <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-2">
                    Step {i + 1}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-400">{step.desc}</p>
                </div>
                {i < 3 && (
                  <ChevronRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-blue-400/50 z-20" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const { t } = useApp();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Camera, title: t.features.camera, desc: t.features.cameraDesc, gradient: "from-blue-500/20 to-cyan-500/20", border: "border-blue-500/20" },
    { icon: Mic, title: t.features.voice, desc: t.features.voiceDesc, gradient: "from-purple-500/20 to-pink-500/20", border: "border-purple-500/20" },
    { icon: BarChart3, title: t.features.dashboard, desc: t.features.dashboardDesc, gradient: "from-green-500/20 to-emerald-500/20", border: "border-green-500/20" },
    { icon: Bell, title: t.features.alerts, desc: t.features.alertsDesc, gradient: "from-red-500/20 to-orange-500/20", border: "border-red-500/20" },
    { icon: Activity, title: t.features.profile, desc: t.features.profileDesc, gradient: "from-amber-500/20 to-yellow-500/20", border: "border-amber-500/20" },
    { icon: Wifi, title: t.features.rural, desc: t.features.ruralDesc, gradient: "from-teal-500/20 to-cyan-500/20", border: "border-teal-500/20" },
  ];

  return (
    <section ref={ref} className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-5xl font-bold text-center mb-16 font-['Space_Grotesk'] gradient-text"
        >
          {t.features.title}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className={`glass-card p-6 border ${feat.border} relative overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <Icon className="w-10 h-10 text-blue-400 mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { t } = useApp();

  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="glass-card p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10" />
          <div className="relative z-10">
            <Heart className="w-16 h-16 text-red-400 mx-auto mb-6 animate-heartbeat" />
            <h2 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] mb-4 gradient-text">
              Try the AI Health Scanner
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
              Experience the future of workplace health screening. Use your camera or voice for an instant AI health assessment.
            </p>
            <Link href="/scanner" className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-4">
              <Scan className="w-5 h-5" />
              Launch Scanner
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-blue-400" />
          <span className="font-bold font-['Space_Grotesk'] gradient-text">AarogyaAI</span>
          <span className="text-gray-500 text-sm">© 2026</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-gray-500">
          <span>Passive Workplace Health Intelligence</span>
          <span>•</span>
          <span>Made for Healthcare Innovation</span>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <div className="page-enter">
      <HeroSection />
      <StatsSection />
      <WorkflowSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
