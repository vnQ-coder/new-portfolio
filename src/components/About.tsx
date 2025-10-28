"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { personalInfo } from "@/lib/data";
import { Code2, Cloud, DollarSign } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Fullstack Developer",
    description: "MERN, NestJS",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Cloud,
    title: "Cloud Engineer",
    description: "AWS, Docker, EKS, Terraform",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: DollarSign,
    title: "SaaS Builder",
    description: "Stripe, Subscriptions, Multi-Tenant",
    gradient: "from-green-500 to-emerald-500",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {personalInfo.bio}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="p-6 h-full border-2 hover:border-primary/50 transition-all">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${highlight.gradient} flex items-center justify-center mb-4`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {highlight.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {highlight.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
