import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/hooks/useApp";
import Navbar from "@/components/layout/Navbar";
import HealthChatbot from "@/components/ai/HealthChatbot";

export const metadata: Metadata = {
  title: "AarogyaAI – Passive Workplace Health Intelligence System",
  description: "AI-powered health screening that detects physical and mental health risks using camera and voice analysis. Empowering workplaces with intelligent health monitoring.",
  keywords: ["health", "AI", "workplace", "screening", "mental health", "AarogyaAI"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-grid antialiased">
        <AppProvider>
          <Navbar />
          <main className="pt-16 min-h-screen">
            {children}
          </main>
          <HealthChatbot />
        </AppProvider>
      </body>
    </html>
  );
}
