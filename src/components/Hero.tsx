"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/data";
import { ArrowRight, TrendingUp, Users, Code2, CheckCircle2, Award } from "lucide-react";

const techBadges = [
  { name: "React", icon: "⚛️", color: "from-blue-500 to-cyan-500" },
  { name: "Next.js", icon: "▲", color: "from-gray-900 to-gray-700" },
  { name: "AWS", icon: "☁️", color: "from-orange-400 to-orange-600" },
  { name: "NestJS", icon: "🔄", color: "from-red-500 to-pink-500" },
  { name: "PostgreSQL", icon: "🐘", color: "from-blue-600 to-blue-800" },
  { name: "Redis", icon: "🔴", color: "from-red-600 to-red-800" },
];

const achievements = [
  { metric: "5+", label: "Years Experience", icon: TrendingUp },
  { metric: "$5M+", label: "Transactions Processed", icon: Code2 },
  { metric: "10K+", label: "Active Users", icon: Users },
  { metric: "99.9%", label: "System Uptime", icon: CheckCircle2 },
];

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-32">
      {/* Animated Mesh Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-transparent to-violet-500/10 animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(20,184,166,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(139,92,246,0.08),transparent_50%)]" />
      </div>

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />

      {/* Floating Tech Badges - Positioned around the title */}
      <div className="absolute inset-0 pointer-events-none">
        {techBadges.map((badge, index) => {
          const positions = [
            { top: "15%", left: "5%", delay: 0.3 },
            { top: "10%", right: "10%", delay: 0.4 },
            { top: "25%", left: "8%", delay: 0.5 },
            { top: "18%", right: "12%", delay: 0.6 },
            { top: "35%", left: "6%", delay: 0.7 },
            { top: "30%", right: "8%", delay: 0.8 },
          ];
          const pos = positions[index] || { top: "50%", left: "50%" };
          
          return (
            <motion.div
              key={badge.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: pos.delay, duration: 0.5 }}
              className="absolute group"
              style={{
                ...(pos.left ? { left: pos.left } : { right: pos.right }),
                top: pos.top,
              }}
              whileHover={{ scale: 1.15 }}
            >
              <div className="relative">
                <div className={`absolute inset-0 bg-gradient-to-r ${badge.color} opacity-15 blur-xl group-hover:opacity-25 transition-opacity`} />
                <span className="relative flex items-center gap-1.5 px-3 py-1.5 bg-background/90 backdrop-blur-md rounded-full text-xs font-semibold border border-primary/20 group-hover:border-primary/40 transition-all shadow-sm">
                  <span className="text-base">{badge.icon}</span>
                  {badge.name}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Professional Badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-teal-500/10 via-violet-500/10 to-teal-500/10 rounded-full mb-6 border border-primary/20 backdrop-blur-sm"
            >
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-medium">Senior Full Stack Engineer</span>
              <Award className="h-3.5 w-3.5 text-amber-500" />
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl md:text-7xl font-bold mb-4 leading-[1.1]"
            >
              <span className="bg-gradient-to-r from-teal-400 via-violet-500 to-teal-400 bg-clip-text text-transparent">
                {personalInfo.title}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-base md:text-xl text-muted-foreground mb-5 max-w-2xl mx-auto font-normal"
            >
              Building enterprise-scale SaaS platforms
            </motion.p>

            {/* Key Technologies - Horizontal List */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-background/50 backdrop-blur-sm rounded-lg border border-primary/10">
                <span className="text-sm font-medium text-primary">MERN</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm font-medium text-primary">NestJS</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm font-medium text-primary">AWS</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm font-medium text-primary">Microservices</span>
              </div>
            </motion.div>

            {/* Key Highlights */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-2 mb-10"
            >
              {["System Design Expert", "Cloud Architecture", "Production-Ready Solutions"].map((tag, idx) => (
                <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 bg-background/40 backdrop-blur-sm rounded-md border border-primary/10">
                  <CheckCircle2 className="h-3 w-3 text-green-500 flex-shrink-0" />
                  <span className="text-xs">{tag}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
            >
              <Button
                size="lg"
                onClick={() => scrollToSection("#projects")}
                className="group text-base px-6 py-3 h-auto bg-gradient-to-r from-teal-500 to-violet-500 hover:from-teal-600 hover:to-violet-600 shadow-lg"
              >
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("#contact")}
                className="text-base px-6 py-3 h-auto border-2 hover:bg-primary hover:text-primary-foreground"
              >
                Let&apos;s Connect
              </Button>
            </motion.div>

            {/* Achievement Stats - Smaller */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
            >
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.1 + index * 0.05 }}
                    className="flex flex-col items-center p-3 bg-background/40 backdrop-blur-sm rounded-lg border border-primary/10 hover:border-primary/30 transition-colors"
                  >
                    <Icon className="h-5 w-5 mb-1.5 text-primary" />
                    <div className="text-2xl font-bold bg-gradient-to-r from-teal-500 to-violet-500 bg-clip-text text-transparent">
                      {achievement.metric}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-0.5 text-center">
                      {achievement.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Scroll</span>
          <div className="w-5 h-8 border-2 rounded-full flex items-start justify-center p-1.5 border-primary/30">
            <div className="w-1 h-2 bg-gradient-to-b from-teal-500 to-violet-500 rounded-full" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
