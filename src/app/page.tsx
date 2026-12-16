"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Play, Users, BarChart3 } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <Play className="w-6 h-6 text-blue-500" />,
      title: "Immersive Video",
      description: "Adaptive streaming with Mux for a buffer-free learning experience."
    },
    {
      icon: <Users className="w-6 h-6 text-purple-500" />,
      title: "Social Learning",
      description: "Connect with peers, track progress, and discuss in real-time."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-pink-500" />,
      title: "Smart Tracking",
      description: "xAPI integration captures every interaction for detailed analytics."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px] animate-pulse-slow" />
      </div>

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="flex items-center justify-between p-6 px-4 md:px-12 max-w-7xl mx-auto">
          <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Engaging LMS
          </div>
          <div className="flex gap-4">
            <Link href="/auth/signin" className="px-5 py-2.5 text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/auth/signin" className="px-5 py-2.5 text-sm font-medium bg-white text-black rounded-full hover:bg-gray-200 transition-colors">
              Get Started
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-blue-300 mb-4 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Next-Gen Learning Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Learning, <span className="text-gradient">Reimagined.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Experience a social-first LMS that blends premium video content with community engagement.
              Designed for the modern learner.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Link href="/dashboard">
                <button className="px-8 py-4 text-lg font-bold bg-white text-black rounded-full hover:bg-gray-200 transition-all transform hover:scale-105 shadow-lg shadow-white/10 w-full sm:w-auto">
                  Start Learning Now
                </button>
              </Link>
              <Link href="/about">
                <button className="px-8 py-4 text-lg font-medium border border-white/20 hover:bg-white/10 rounded-full transition-all w-full sm:w-auto backdrop-blur-sm">
                  View Features
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 max-w-6xl w-full px-4"
          >
            {features.map((feature, index) => (
              <div key={index} className="glass-card p-8 rounded-3xl text-left hover:bg-white/15 transition-colors group">
                <div className="mb-4 p-3 rounded-2xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </motion.div>
        </main>

        <footer className="border-t border-white/10 mt-32 py-12 text-center text-gray-500 text-sm">
          <p>© 2026 Engaging LMS.</p>
        </footer>
      </div>
    </div>
  );
}
