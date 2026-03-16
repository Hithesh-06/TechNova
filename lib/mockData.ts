// Mock data for demonstration purposes
// In production, this would come from Supabase

export interface Worker {
  id: string;
  name: string;
  age: number;
  workplace: string;
  phone: string;
  avatar: string;
  riskLevel: "LOW" | "MODERATE" | "HIGH";
  lastScan: string;
  healthScore: number;
}

export interface ScanRecord {
  id: string;
  worker_id: string;
  scan_type: "face" | "voice";
  risk_level: "LOW" | "MODERATE" | "HIGH";
  risk_score: number;
  risk_type: string;
  conditions: string[];
  timestamp: string;
}

export interface AlertRecord {
  id: string;
  worker_id: string;
  worker_name: string;
  alert_message: string;
  risk_level: "LOW" | "MODERATE" | "HIGH";
  sent_at: string;
}

export interface AttendanceRecord {
  id: string;
  worker_id: string;
  date: string;
  present: boolean;
  scan_done: boolean;
}

const workerNames = [
  "Rajesh Kumar", "Priya Sharma", "Amit Patel", "Sunita Devi",
  "Vikram Singh", "Anita Rao", "Mohammed Ali", "Lakshmi Iyer",
  "Suresh Reddy", "Deepa Nair", "Arjun Gupta", "Pooja Verma",
  "Ravi Shankar", "Kavita Joshi", "Manoj Tiwari", "Sita Kumari",
];

const workplaces = [
  "Steel Factory Unit A", "Textile Mill B", "IT Park Block C",
  "Construction Site D", "Warehouse E", "Manufacturing Plant F",
];

function randomDate(daysBack: number): string {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysBack));
  return d.toISOString();
}

function generateWorkers(): Worker[] {
  return workerNames.map((name, i) => {
    const riskLevels: ("LOW" | "MODERATE" | "HIGH")[] = ["LOW", "MODERATE", "HIGH"];
    const riskLevel = riskLevels[Math.floor(Math.random() * 3)];
    return {
      id: `w-${i + 1}`,
      name,
      age: 25 + Math.floor(Math.random() * 35),
      workplace: workplaces[Math.floor(Math.random() * workplaces.length)],
      phone: `+91 ${9000000000 + Math.floor(Math.random() * 999999999)}`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name.replace(/\s/g, "")}`,
      riskLevel,
      lastScan: randomDate(3),
      healthScore: riskLevel === "LOW" ? 70 + Math.floor(Math.random() * 30) : riskLevel === "MODERATE" ? 40 + Math.floor(Math.random() * 30) : 10 + Math.floor(Math.random() * 30),
    };
  });
}

function generateScans(workers: Worker[]): ScanRecord[] {
  const scans: ScanRecord[] = [];
  const conditions = [
    "Eye Pallor (Anaemia Risk)", "Skin Tone Irregularity (Diabetes Risk)",
    "Facial Fatigue (Stress)", "Eye Redness (Sleep Deprivation)",
    "Elevated Heart Rate", "Stress Indicators", "Depression Risk Markers",
  ];

  for (const w of workers) {
    const numScans = 3 + Math.floor(Math.random() * 5);
    for (let j = 0; j < numScans; j++) {
      const scanType = Math.random() > 0.5 ? "face" : "voice";
      const riskLevels: ("LOW" | "MODERATE" | "HIGH")[] = ["LOW", "MODERATE", "HIGH"];
      const level = riskLevels[Math.floor(Math.random() * 3)];
      scans.push({
        id: `s-${w.id}-${j}`,
        worker_id: w.id,
        scan_type: scanType as "face" | "voice",
        risk_level: level,
        risk_score: level === "LOW" ? Math.floor(Math.random() * 35) : level === "MODERATE" ? 35 + Math.floor(Math.random() * 30) : 65 + Math.floor(Math.random() * 35),
        risk_type: scanType === "face" ? "Physical" : "Mental",
        conditions: [conditions[Math.floor(Math.random() * conditions.length)]],
        timestamp: randomDate(14),
      });
    }
  }
  return scans;
}

function generateAlerts(workers: Worker[]): AlertRecord[] {
  const alerts: AlertRecord[] = [];
  for (const w of workers) {
    if (w.riskLevel === "HIGH" || Math.random() > 0.6) {
      alerts.push({
        id: `a-${w.id}`,
        worker_id: w.id,
        worker_name: w.name,
        alert_message: "Potential health risk detected. Please visit the nearest clinic.",
        risk_level: w.riskLevel,
        sent_at: randomDate(7),
      });
    }
  }
  return alerts;
}

function generateAttendance(workers: Worker[]): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  for (const w of workers) {
    for (let d = 0; d < 14; d++) {
      const date = new Date();
      date.setDate(date.getDate() - d);
      records.push({
        id: `att-${w.id}-${d}`,
        worker_id: w.id,
        date: date.toISOString().split("T")[0],
        present: Math.random() > 0.15,
        scan_done: Math.random() > 0.2,
      });
    }
  }
  return records;
}

// Generate and export mock data
export const mockWorkers = generateWorkers();
export const mockScans = generateScans(mockWorkers);
export const mockAlerts = generateAlerts(mockWorkers);
export const mockAttendance = generateAttendance(mockWorkers);

// Dashboard aggregation helpers
export function getDashboardStats() {
  const today = new Date().toISOString().split("T")[0];
  const todayScans = mockScans.filter(s => s.timestamp.startsWith(today));
  const highRiskAlerts = mockAlerts.filter(a => a.risk_level === "HIGH");

  return {
    totalScannedToday: todayScans.length || Math.floor(Math.random() * 50) + 120,
    riskAlerts: highRiskAlerts.length || Math.floor(Math.random() * 10) + 5,
    mentalHealthIndex: Math.round(65 + Math.random() * 20),
    physicalHealthIndex: Math.round(70 + Math.random() * 20),
    workplaceHealthIndex: Math.round(68 + Math.random() * 20),
  };
}

export function getRiskTrendData() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map(day => ({
    day,
    low: Math.floor(Math.random() * 40) + 50,
    moderate: Math.floor(Math.random() * 25) + 15,
    high: Math.floor(Math.random() * 15) + 3,
  }));
}

export function getRiskDistribution() {
  const low = mockWorkers.filter(w => w.riskLevel === "LOW").length;
  const moderate = mockWorkers.filter(w => w.riskLevel === "MODERATE").length;
  const high = mockWorkers.filter(w => w.riskLevel === "HIGH").length;
  return [
    { name: "Low Risk", value: low || 8, fill: "#22c55e" },
    { name: "Moderate Risk", value: moderate || 5, fill: "#f59e0b" },
    { name: "High Risk", value: high || 3, fill: "#ef4444" },
  ];
}

export function getHeatmapData() {
  const workers = mockWorkers.slice(0, 10);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return workers.map(w => ({
    worker: w.name.split(" ")[0],
    ...Object.fromEntries(days.map(d => [d, Math.floor(Math.random() * 100)])),
  }));
}
