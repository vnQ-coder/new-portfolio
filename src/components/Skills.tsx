"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Card } from "@/components/ui/card";

const skillDescriptions: Record<string, string> = {
  "React": "Building interactive UIs with React Hooks, Context API, and performance optimization",
  "Next.js": "Full-stack SSR/SSG applications with App Router, Server Components, and API routes",
  "TypeScript": "Type-safe applications with advanced typing, generics, and interface design",
  "Redux": "State management with Redux Toolkit for complex application architectures",
  "TailwindCSS": "Utility-first CSS for rapid UI development and responsive design",
  "Node.js": "Server-side JavaScript runtime for building scalable backend services",
  "NestJS": "Enterprise-grade Node.js framework with dependency injection and modular architecture",
  "Express.js": "Fast, unopinionated web framework for Node.js RESTful APIs",
  "GraphQL": "Flexible query language for APIs with type-safe schema definitions",
  "WebSockets": "Real-time bidirectional communication for live features and dashboards",
  "AWS": "Cloud infrastructure with EKS, Lambda, S3, RDS, and auto-scaling capabilities",
  "Docker": "Containerized deployments for consistent environments across dev/prod",
  "EKS": "Managed Kubernetes service for orchestrating containerized applications",
  "Terraform": "Infrastructure as Code for provisioning and managing cloud resources",
  "CI/CD": "Automated pipelines with GitHub Actions, Bitbucket, and GitLab CI",
  "MongoDB": "NoSQL database with schema design, aggregation pipelines, and indexing",
  "PostgreSQL": "Relational database with query optimization, transactions, and ACID compliance",
  "Redis": "In-memory data store for caching, session management, and pub/sub",
  "Supabase": "Open-source Firebase alternative with Postgres, auth, and real-time",
  "Stripe": "Payment processing, subscriptions, webhooks, and PCI-compliant integrations",
  "Shopify": "E-commerce platform integrations with order management and inventory sync",
  "WooCommerce": "WordPress e-commerce plugins with custom payment gateways",
  "OAuth 2.0": "Authentication and authorization with social login and JWT tokens",
};

export function Skills() {
  const skillCategories = [
    { title: "Frontend Development", description: "Modern UI frameworks and libraries", skills: skills.frontend, gradient: "from-blue-500 to-cyan-500" },
    { title: "Backend Engineering", description: "RESTful APIs, microservices, and real-time systems", skills: skills.backend, gradient: "from-green-500 to-emerald-500" },
    { title: "Cloud & DevOps", description: "Infrastructure automation and container orchestration", skills: skills.cloud, gradient: "from-orange-500 to-red-500" },
    { title: "Database Systems", description: "Relational, NoSQL, and in-memory data stores", skills: skills.database, gradient: "from-purple-500 to-pink-500" },
    { title: "Third-Party Integrations", description: "Payment gateways, e-commerce, and authentication", skills: skills.integrations, gradient: "from-teal-500 to-violet-500" },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-teal-500 to-violet-500 bg-clip-text text-transparent">
              Technical Expertise
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for building enterprise-scale, production-ready applications
          </p>
        </motion.div>

        <div className="space-y-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <Card className="p-6 border-2 hover:border-primary/50 transition-all">
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.gradient} flex items-center justify-center`}>
                    <span className="text-2xl">💻</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{category.title}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                  {category.skills.map((skill, index) => (
                    <TooltipProvider key={skill.name}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.3,
                              delay: categoryIndex * 0.1 + index * 0.05,
                            }}
                            whileHover={{ scale: 1.05, y: -2 }}
                          >
                            <Card className="p-3 border hover:border-primary/50 transition-all cursor-pointer group">
                              <div className="flex items-center gap-2">
                                <span className="text-2xl">{skill.icon}</span>
                                <span className="font-semibold text-sm group-hover:text-primary transition-colors">
                                  {skill.name}
                                </span>
                              </div>
                            </Card>
                          </motion.div>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="max-w-xs">
                          <p className="font-semibold mb-1">{skill.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {skillDescriptions[skill.name] || `Expert-level proficiency in ${skill.name}`}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <Card className="p-6 bg-gradient-to-r from-teal-500/10 via-violet-500/10 to-teal-500/10 border-primary/20">
            <p className="text-lg text-muted-foreground">
              <span className="font-semibold text-primary">5+ Years</span> of hands-on experience with production-grade applications
              <br />
              Currently architecting <span className="font-semibold text-primary">scalable SaaS platforms</span> serving 10,000+ active users
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
