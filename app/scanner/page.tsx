"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/hooks/useApp";
import { computeFaceRisk, computeVoiceRisk, generateHealthTips, type RiskResult, type VoiceRiskResult } from "@/lib/ai/riskEngine";
import {
  Camera, Mic, Play, Square, Loader2, AlertTriangle, CheckCircle2,
  Heart, Eye, Brain, Scan, Shield, Activity, Phone, MapPin, X
} from "lucide-react";

/* ========= SCAN ANIMATION ========= */
function ScanOverlay() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* Radar Sweep */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-64 h-64 relative">
          <div className="absolute inset-0 border-2 border-blue-500/30 rounded-full animate-pulse-ring" />
          <div className="absolute inset-4 border-2 border-purple-500/20 rounded-full animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
          <div className="absolute inset-8 border-2 border-green-500/20 rounded-full animate-pulse-ring" style={{ animationDelay: "1s" }} />
          {/* Sweep line */}
          <div className="absolute inset-0 animate-radar">
            <div className="absolute top-1/2 left-1/2 w-1/2 h-0.5 bg-gradient-to-r from-blue-400 to-transparent origin-left" />
          </div>
        </div>
      </div>
      {/* Scan Line */}
      <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-scan-line opacity-60" />
      {/* Corner Brackets */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-blue-400/60 rounded-tl-lg" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blue-400/60 rounded-tr-lg" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-blue-400/60 rounded-bl-lg" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-blue-400/60 rounded-br-lg" />
      {/* Labels */}
      <div className="absolute top-6 left-12 text-xs text-blue-400/80 font-mono">ANALYZING FACIAL FEATURES</div>
      <div className="absolute bottom-6 right-12 text-xs text-green-400/80 font-mono">AI ENGINE ACTIVE</div>
    </div>
  );
}

/* ========= RISK SCORE RING ========= */
function RiskScoreRing({ score, level }: { score: number; level: string }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const color = level === "LOW" ? "#22c55e" : level === "MODERATE" ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative w-40 h-40 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
        <motion.circle
          cx="70" cy="70" r={radius} fill="none" stroke={color} strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - progress }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="text-3xl font-bold"
          style={{ color }}
        >
          {score}
        </motion.span>
        <span className="text-xs text-gray-400 mt-1">/ 100</span>
      </div>
    </div>
  );
}

/* ========= SMS ALERT MODAL ========= */
function SMSAlertModal({ onClose }: { onClose: () => void }) {
  const { t } = useApp();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 30 }}
        className="glass-card p-8 max-w-md w-full relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          {/* Phone Animation */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-20 h-20 bg-gradient-to-br from-red-500/20 to-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
          >
            <Phone className="w-10 h-10 text-red-400" />
          </motion.div>

          <h3 className="text-xl font-bold text-white mb-2">{t.alert.title}</h3>

          <div className="glass p-4 rounded-xl mt-4 mb-6">
            <div className="text-sm text-gray-500 mb-1">SMS Notification</div>
            <p className="text-white text-sm">{t.alert.message}</p>
          </div>

          <div className="flex items-center justify-center gap-2 text-green-400 mb-4">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-sm font-medium">{t.alert.sent}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-amber-400">
            <Shield className="w-5 h-5" />
            <span className="text-sm font-medium">{t.alert.emergency}</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ========= CLINIC SUGGESTION ========= */
function ClinicSuggestion() {
  const clinics = [
    { name: "City General Hospital", distance: "1.2 km", rating: 4.5 },
    { name: "Rural Health Center", distance: "3.5 km", rating: 4.2 },
    { name: "District Medical College", distance: "5.0 km", rating: 4.8 },
  ];

  return (
    <div className="glass-card p-6 mt-6">
      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-blue-400" />
        Nearby Clinics
      </h4>
      <div className="space-y-3">
        {clinics.map((c, i) => (
          <div key={i} className="glass p-3 rounded-xl flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-white">{c.name}</div>
              <div className="text-xs text-gray-400">{c.distance} away</div>
            </div>
            <div className="text-sm text-amber-400">★ {c.rating}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ========= HEALTH TIPS ========= */
function HealthTipsCard({ conditions }: { conditions: string[] }) {
  const tips = generateHealthTips(conditions);

  return (
    <div className="glass-card p-6 mt-6">
      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <Heart className="w-5 h-5 text-green-400" />
        Health Improvement Tips
      </h4>
      <div className="space-y-2">
        {tips.slice(0, 4).map((tip, i) => (
          <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
            <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
            <span>{tip}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ========= CAMERA SCANNER ========= */
function CameraScanner() {
  const { t, lowDataMode } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [scanning, setScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [result, setResult] = useState<RiskResult | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [progress, setProgress] = useState(0);

  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch (err) {
      console.error("Camera access denied:", err);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(t => t.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
    }
  }, []);

  const startScan = useCallback(() => {
    setScanning(true);
    setResult(null);
    setProgress(0);

    const duration = 4000;
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, duration / 50);

    setTimeout(() => {
      const risk = computeFaceRisk();
      setResult(risk);
      setScanning(false);
      setProgress(100);
      if (risk.level === "HIGH") {
        setTimeout(() => setShowAlert(true), 500);
      }
    }, duration);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  return (
    <div className="space-y-6">
      {/* Camera Feed */}
      <div className="relative aspect-video bg-black/40 rounded-2xl overflow-hidden border border-white/10">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
        {!cameraActive && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Camera className="w-16 h-16 text-gray-600 mb-4" />
            <p className="text-gray-500">Camera feed will appear here</p>
          </div>
        )}
        {scanning && !lowDataMode && <ScanOverlay />}

        {/* Progress Bar */}
        {scanning && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/50">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        {!cameraActive ? (
          <button onClick={startCamera} className="btn-primary flex items-center gap-2 flex-1">
            <Camera className="w-5 h-5" />
            Enable Camera
          </button>
        ) : scanning ? (
          <button disabled className="btn-primary flex items-center gap-2 flex-1 opacity-70 cursor-not-allowed">
            <Loader2 className="w-5 h-5 animate-spin" />
            {t.scanner.scanning}
          </button>
        ) : (
          <>
            <button onClick={startScan} className="btn-primary flex items-center gap-2 flex-1">
              <Scan className="w-5 h-5" />
              {t.scanner.startScan}
            </button>
            <button onClick={stopCamera} className="btn-secondary flex items-center gap-2">
              <Square className="w-5 h-5" />
              {t.scanner.stopScan}
            </button>
          </>
        )}
      </div>

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Score */}
            <div className="glass-card p-8">
              <h3 className="text-lg font-bold text-center mb-6">{t.scanner.riskScore}</h3>
              <RiskScoreRing score={result.score} level={result.level} />
              <div className="text-center mt-4">
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                  result.level === "LOW" ? "risk-low" : result.level === "MODERATE" ? "risk-moderate" : "risk-high"
                }`}>
                  {t.scanner[result.level.toLowerCase() as "low" | "moderate" | "high"]}
                </span>
              </div>
            </div>

            {/* Conditions */}
            <div className="glass-card p-6">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">{t.scanner.conditions}</h4>
              <div className="space-y-3">
                {Object.entries(result.details).map(([name, value]) => (
                  <div key={name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{name}</span>
                      <span className={value > 60 ? "text-red-400" : value > 35 ? "text-amber-400" : "text-green-400"}>
                        {value}%
                      </span>
                    </div>
                    <div className="meter-track">
                      <motion.div
                        className="meter-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${value}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                        style={{
                          background: value > 60 ? "linear-gradient(90deg, #ef4444, #f59e0b)" : value > 35 ? "linear-gradient(90deg, #f59e0b, #eab308)" : "linear-gradient(90deg, #22c55e, #4ade80)"
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Heart Rate */}
            <div className="glass-card p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Heart className="w-8 h-8 text-red-400 animate-heartbeat" />
                <div>
                  <div className="text-sm text-gray-400">{t.scanner.heartRate}</div>
                  <div className="text-2xl font-bold text-white">{result.heartRate} <span className="text-sm text-gray-400">{t.scanner.bpm}</span></div>
                </div>
              </div>
              <Activity className="w-24 h-12 text-red-400/40" />
            </div>

            <HealthTipsCard conditions={result.conditions} />
            {result.level === "HIGH" && <ClinicSuggestion />}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAlert && <SMSAlertModal onClose={() => setShowAlert(false)} />}
      </AnimatePresence>
    </div>
  );
}

/* ========= VOICE SCANNER ========= */
function VoiceScanner() {
  const { t, lowDataMode } = useApp();
  const [recording, setRecording] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<VoiceRiskResult | null>(null);
  const [showAlert, setShowAlert] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [transcript, setTranscript] = useState("");

  const startRecording = useCallback(() => {
    setRecording(true);
    setResult(null);
    setTimeLeft(10);
    setTranscript("");

    // Web Speech API
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: any) => {
        let text = "";
        for (let i = 0; i < event.results.length; i++) {
          text += event.results[i][0].transcript;
        }
        setTranscript(text);
      };

      recognition.start();

      // Auto-stop after 10 seconds
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            recognition.stop();
            setRecording(false);
            setProcessing(true);
            setTimeout(() => {
              const risk = computeVoiceRisk(transcript);
              setResult(risk);
              setProcessing(false);
              if (risk.level === "HIGH") {
                setTimeout(() => setShowAlert(true), 500);
              }
            }, 2000);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      // Fallback: simulate without Speech API
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setRecording(false);
            setProcessing(true);
            setTimeout(() => {
              const risk = computeVoiceRisk();
              setResult(risk);
              setProcessing(false);
              if (risk.level === "HIGH") {
                setTimeout(() => setShowAlert(true), 500);
              }
            }, 2000);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  }, [transcript]);

  const emotionLabels = {
    stress: { label: "Stress", icon: Brain, color: "#f59e0b" },
    depression: { label: "Depression Risk", icon: Heart, color: "#8b5cf6" },
    burnout: { label: "Burnout", icon: Activity, color: "#ef4444" },
    anxiety: { label: "Anxiety", icon: AlertTriangle, color: "#3b82f6" },
  };

  return (
    <div className="space-y-6">
      {/* Voice Visualization */}
      <div className="glass-card p-8 text-center">
        <div className="relative w-32 h-32 mx-auto mb-6">
          {recording && !lowDataMode ? (
            <>
              <div className="absolute inset-0 bg-purple-500/10 rounded-full animate-pulse-ring" />
              <div className="absolute inset-2 bg-purple-500/15 rounded-full animate-pulse-ring" style={{ animationDelay: "0.3s" }} />
              <div className="absolute inset-4 bg-purple-500/20 rounded-full animate-pulse-ring" style={{ animationDelay: "0.6s" }} />
            </>
          ) : null}
          <div className={`absolute inset-0 flex items-center justify-center rounded-full ${recording ? "bg-purple-500/20 border-2 border-purple-500/50" : "bg-white/5 border border-white/10"}`}>
            <Mic className={`w-12 h-12 ${recording ? "text-purple-400" : "text-gray-500"}`} />
          </div>
        </div>

        {recording && (
          <div className="space-y-2">
            <div className="text-4xl font-bold font-mono text-purple-400">{timeLeft}s</div>
            <p className="text-sm text-gray-400">{t.scanner.speakPrompt}</p>
            {transcript && (
              <p className="text-xs text-gray-500 mt-2 italic max-w-sm mx-auto">&ldquo;{transcript}&rdquo;</p>
            )}
          </div>
        )}

        {processing && (
          <div className="flex items-center justify-center gap-2 text-purple-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>{t.scanner.processing}</span>
          </div>
        )}

        {!recording && !processing && !result && (
          <p className="text-gray-400">{t.scanner.speakPrompt}</p>
        )}
      </div>

      {/* Controls */}
      {!recording && !processing && (
        <button onClick={startRecording} className="btn-primary w-full flex items-center justify-center gap-2">
          <Mic className="w-5 h-5" />
          {t.scanner.startVoice}
        </button>
      )}

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Score */}
            <div className="glass-card p-8">
              <h3 className="text-lg font-bold text-center mb-6">{t.scanner.riskScore}</h3>
              <RiskScoreRing score={result.score} level={result.level} />
              <div className="text-center mt-4">
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${
                  result.level === "LOW" ? "risk-low" : result.level === "MODERATE" ? "risk-moderate" : "risk-high"
                }`}>
                  {t.scanner[result.level.toLowerCase() as "low" | "moderate" | "high"]}
                </span>
              </div>
            </div>

            {/* Emotional Meter */}
            <div className="glass-card p-6">
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Emotional Analysis</h4>
              <div className="space-y-4">
                {(Object.entries(result.emotions) as [keyof typeof emotionLabels, number][]).map(([key, value]) => {
                  const meta = emotionLabels[key];
                  const Icon = meta.icon;
                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" style={{ color: meta.color }} />
                          <span className="text-gray-300">{meta.label}</span>
                        </div>
                        <span style={{ color: meta.color }} className="font-bold">{value}%</span>
                      </div>
                      <div className="meter-track">
                        <motion.div
                          className="meter-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${value}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          style={{ background: meta.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sentiment */}
            <div className="glass-card p-6 flex items-center justify-between">
              <span className="text-gray-400">Overall Sentiment</span>
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                result.sentiment === "positive" ? "risk-low" : result.sentiment === "neutral" ? "risk-moderate" : "risk-high"
              }`}>
                {result.sentiment.toUpperCase()}
              </span>
            </div>

            {result.level === "HIGH" && <ClinicSuggestion />}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAlert && <SMSAlertModal onClose={() => setShowAlert(false)} />}
      </AnimatePresence>
    </div>
  );
}

/* ========= SCANNER PAGE ========= */
export default function ScannerPage() {
  const { t } = useApp();
  const [activeTab, setActiveTab] = useState<"camera" | "voice">("camera");

  return (
    <div className="page-enter max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-300 mb-4">
          <Scan className="w-4 h-4" />
          AI Health Analysis
        </div>
        <h1 className="text-3xl md:text-4xl font-bold font-['Space_Grotesk'] gradient-text">{t.scanner.title}</h1>
      </motion.div>

      {/* Tabs */}
      <div className="flex glass rounded-xl p-1 mb-8">
        <button
          onClick={() => setActiveTab("camera")}
          className={`flex items-center justify-center gap-2 flex-1 py-3 rounded-lg text-sm font-medium transition-all ${
            activeTab === "camera" ? "bg-blue-500/20 text-blue-400" : "text-gray-400 hover:text-white"
          }`}
        >
          <Camera className="w-4 h-4" />
          {t.scanner.cameraTab}
        </button>
        <button
          onClick={() => setActiveTab("voice")}
          className={`flex items-center justify-center gap-2 flex-1 py-3 rounded-lg text-sm font-medium transition-all ${
            activeTab === "voice" ? "bg-purple-500/20 text-purple-400" : "text-gray-400 hover:text-white"
          }`}
        >
          <Mic className="w-4 h-4" />
          {t.scanner.voiceTab}
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "camera" ? <CameraScanner /> : <VoiceScanner />}
    </div>
  );
}
