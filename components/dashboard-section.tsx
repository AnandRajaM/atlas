"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import {
  FileText,
  TrendingUp,
  Shield,
  ArrowUpRight,
  Play,
  Sparkles,
  ChevronRight,
  Users,
  IndianRupee,
  Clock,
  CheckCircle2
} from "lucide-react"

function AnimatedCounter({ value, suffix = "", prefix = "", duration = 2 }: { value: number; suffix?: string; prefix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOut * value))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isInView, value, duration])

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>
}

function BentoCard({
  children,
  className = "",
  delay = 0,
  hover = true
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  hover?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`relative group ${className}`}
    >
      <div className={`relative h-full rounded-3xl bg-white border border-slate-200/80 overflow-hidden transition-all duration-500 ${hover ? "hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1" : ""}`}>
        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 via-transparent to-purple-50/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        {children}
      </div>
    </motion.div>
  )
}

function FloatingElement({ children, delay = 0, duration = 6, y = 15 }: { children: React.ReactNode; delay?: number; duration?: number; y?: number }) {
  return (
    <motion.div
      animate={{
        y: [-y / 2, y / 2, -y / 2],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {children}
    </motion.div>
  )
}

export function DashboardSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])

  const stats = [
    { value: 2.4, suffix: "M+", label: "Claims Processed", icon: FileText, color: "bg-blue-500" },
    { value: 98.7, suffix: "%", label: "Success Rate", icon: TrendingUp, color: "bg-emerald-500" },
    { value: 150, suffix: "+", label: "Countries", icon: Shield, color: "bg-purple-500" },
  ]

  const features = [
    {
      icon: IndianRupee,
      title: "Smart Recovery",
      description: "AI-powered claim analysis and automated recovery workflows",
      stat: "₹100Cr+",
      statLabel: "recovered monthly"
    },
    {
      icon: Clock,
      title: "48h Resolution",
      description: "Average claim resolution time with intelligent routing",
      stat: "3x",
      statLabel: "faster than industry"
    },
    {
      icon: CheckCircle2,
      title: "Full Compliance",
      description: "Built-in regulatory compliance across 150+ jurisdictions",
      stat: "100%",
      statLabel: "audit pass rate"
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-32 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        {/* Flowing gradient blobs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-100/40 to-cyan-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-purple-100/30 to-pink-100/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-slate-100/50 to-transparent rounded-full blur-3xl" />
      </motion.div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span className="text-blue-600 text-sm font-medium">AI-Powered Platform</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-medium text-slate-900 tracking-tight mb-6"
          >
            Your AI Partner for
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Financial Recovery
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-light"
          >
            Streamline transport claims, automate debt recovery, and gain complete
            visibility across your financial operations.
          </motion.p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">

          {/* Main Feature Card - Large */}
          <BentoCard className="col-span-12 lg:col-span-7" delay={0.1}>
            <div className="p-8 md:p-10 h-full flex flex-col">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 mb-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-emerald-600 text-xs font-medium">Live Dashboard</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-2">
                    Real-time Claims Intelligence
                  </h3>
                  <p className="text-slate-500 max-w-md">
                    Monitor, analyze, and resolve claims with AI-powered insights and automated workflows.
                  </p>
                </div>
                <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors">
                  Get Started
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Mini Dashboard Preview */}
              <div className="flex-1 relative rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 overflow-hidden min-h-[280px]">
                <div className="absolute inset-0 p-4 md:p-6">
                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {stats.map((stat, i) => (
                      <FloatingElement key={stat.label} delay={i * 0.3} y={8}>
                        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                          <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}>
                            <stat.icon className="w-4 h-4 text-white" />
                          </div>
                          <p className="text-2xl font-semibold text-slate-900">
                            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                          </p>
                          <p className="text-xs text-slate-500">{stat.label}</p>
                        </div>
                      </FloatingElement>
                    ))}
                  </div>

                  {/* Chart placeholder */}
                  <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm h-32">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-slate-700">Recovery Trend</span>
                      <span className="text-xs text-emerald-600 font-medium">+23.5%</span>
                    </div>
                    <div className="flex items-end justify-between h-16 gap-1">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 95, 75, 88, 92].map((height, i) => (
                        <motion.div
                          key={i}
                          className="flex-1 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t"
                          initial={{ height: 0 }}
                          animate={isInView ? { height: `${height}%` } : {}}
                          transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Stats Card */}
          <BentoCard className="col-span-12 lg:col-span-5" delay={0.2}>
            <div className="p-8 md:p-10 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">Trusted Worldwide</h3>
                    <p className="text-sm text-slate-500">Enterprise-grade platform</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-5xl md:text-6xl font-semibold text-slate-900 mb-1">
                      <AnimatedCounter value={1500} suffix="+" />
                    </p>
                    <p className="text-slate-500">Companies using our platform</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white flex items-center justify-center text-xs font-medium text-slate-600">
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-slate-500">
                      <span className="text-slate-900 font-medium">+2,847</span> active users this month
                    </p>
                  </div>
                </div>
              </div>

              <button className="mt-8 w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-100 text-slate-700 font-medium hover:bg-slate-200 transition-colors group">
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </button>
            </div>
          </BentoCard>

          {/* Feature Cards Row */}
          {features.map((feature, index) => (
            <BentoCard key={feature.title} className="col-span-12 md:col-span-4" delay={0.3 + index * 0.1}>
              <div className="p-6 md:p-8 h-full">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-5 group-hover:bg-blue-50 transition-colors">
                  <feature.icon className="w-6 h-6 text-slate-600 group-hover:text-blue-600 transition-colors" />
                </div>

                <h4 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h4>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">{feature.description}</p>

                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-slate-900">{feature.stat}</span>
                  <span className="text-sm text-slate-400">{feature.statLabel}</span>
                </div>
              </div>
            </BentoCard>
          ))}

          {/* CTA Card */}
          <BentoCard className="col-span-12" delay={0.6} hover={false}>
            <div className="relative p-8 md:p-12 overflow-hidden">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 opacity-[0.03]" />

              <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-slate-900 mb-2">
                    Ready to transform your operations?
                  </h3>
                  <p className="text-slate-500">Start your free trial today. No credit card required.</p>
                </div>

                <div className="flex items-center gap-4">
                  <button className="px-8 py-4 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-all hover:shadow-lg hover:shadow-slate-900/20 flex items-center gap-2">
                    Start Free Trial
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button className="px-8 py-4 rounded-full border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors">
                    Contact Sales
                  </button>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
