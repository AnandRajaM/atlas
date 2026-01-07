"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion"
import {
  Truck,
  FileCheck,
  AlertCircle,
  ArrowRight,
  TrendingDown,
  BarChart3,
  Banknote,
  Receipt,
  Scale,
  ShieldCheck,
  Zap,
  Globe2,
  CheckCircle,
  Clock,
  Users
} from "lucide-react"

function AnimatedNumber({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(easeOut * value)
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [isInView, value])

  return <span ref={ref}>{decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}{suffix}</span>
}

function ProcessStep({
  step,
  icon: Icon,
  title,
  description,
  delay,
  isActive,
  onHover
}: {
  step: number
  icon: React.ElementType
  title: string
  description: string
  delay: number
  isActive: boolean
  onHover: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      onMouseEnter={onHover}
      className={`relative group cursor-pointer ${isActive ? 'z-10' : ''}`}
    >
      {/* Connection line */}
      {step < 4 && (
        <div className="absolute left-7 top-16 w-px h-16 bg-gradient-to-b from-slate-200 to-transparent" />
      )}

      <div className={`relative flex items-start gap-5 p-5 rounded-2xl transition-all duration-300 ${isActive ? 'bg-white shadow-xl shadow-slate-200/50 scale-[1.02]' : 'hover:bg-white/50'}`}>
        <div className={`relative shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-blue-500' : 'bg-slate-100 group-hover:bg-slate-200'}`}>
          <Icon className={`w-6 h-6 transition-colors ${isActive ? 'text-white' : 'text-slate-600'}`} />

          {/* Step number badge */}
          <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${isActive ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-500'}`}>
            {step}
          </div>
        </div>

        <div className="flex-1 pt-1">
          <h4 className={`text-lg font-semibold mb-1 transition-colors ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
            {title}
          </h4>
          <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
        </div>

        {isActive && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="shrink-0 pt-2"
          >
            <ArrowRight className="w-5 h-5 text-blue-500" />
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

function StatCard({ value, suffix, label, icon: Icon, delay, color }: { value: number; suffix: string; label: string; icon: React.ElementType; delay: number; color: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="relative group"
    >
      <div className="relative p-6 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1">
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-4`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <p className="text-3xl md:text-4xl font-semibold text-slate-900 mb-1">
          <AnimatedNumber value={value} suffix={suffix} />
        </p>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    </motion.div>
  )
}

function FeatureCard({ icon: Icon, title, description, delay }: { icon: React.ElementType; title: string; description: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex items-start gap-4 p-5 rounded-xl hover:bg-white hover:shadow-lg hover:shadow-slate-100/50 transition-all duration-300">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center transition-colors">
          <Icon className="w-5 h-5 text-slate-600 group-hover:text-blue-600 transition-colors" />
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-1">{title}</h4>
          <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function EfficiencySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [activeStep, setActiveStep] = useState(1)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  // Auto-advance steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev % 4) + 1)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const processSteps = [
    { icon: FileCheck, title: "Claim Submission", description: "Automated document capture and intelligent data extraction from any source format" },
    { icon: BarChart3, title: "AI Analysis", description: "Machine learning validates claims against historical data and industry benchmarks" },
    { icon: Scale, title: "Smart Routing", description: "Dynamic assignment to optimal recovery paths based on claim characteristics" },
    { icon: Banknote, title: "Resolution", description: "Automated settlement processing with real-time status tracking and reporting" },
  ]

  const stats = [
    { value: 67, suffix: "%", label: "Faster claim resolution", icon: Zap, color: "bg-blue-500" },
    { value: 94, suffix: "%", label: "First-time resolution rate", icon: CheckCircle, color: "bg-emerald-500" },
    { value: 2.4, suffix: "M", label: "Claims processed annually", icon: Receipt, color: "bg-purple-500" },
    { value: 45, suffix: "%", label: "Cost reduction achieved", icon: TrendingDown, color: "bg-amber-500" },
  ]

  const features = [
    { icon: ShieldCheck, title: "Fraud Detection", description: "AI-powered anomaly detection prevents fraudulent claims" },
    { icon: Globe2, title: "Multi-Currency", description: "Support for 150+ currencies with real-time conversion" },
    { icon: Clock, title: "24/7 Processing", description: "Round-the-clock automated claim processing" },
    { icon: Users, title: "Team Collaboration", description: "Built-in workflows for complex claim escalation" },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white" />

      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-100/30 to-cyan-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-purple-100/20 to-pink-100/20 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-100 mb-6"
          >
            <Receipt className="w-4 h-4 text-purple-500" />
            <span className="text-purple-600 text-sm font-medium">Claims & Recovery</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-medium text-slate-900 tracking-tight mb-6"
          >
            Streamlined Transport
            <span className="block text-slate-400 font-light">Claims Management</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg md:text-xl font-light leading-relaxed"
          >
            From freight disputes to cargo damage claims, our AI-powered platform handles the complete
            lifecycle of transport financial operations with unprecedented efficiency.
          </motion.p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start mb-24">
          {/* Left: Process Steps */}
          <div className="space-y-2">
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-6"
            >
              How it works
            </motion.p>

            {processSteps.map((step, index) => (
              <ProcessStep
                key={step.title}
                step={index + 1}
                icon={step.icon}
                title={step.title}
                description={step.description}
                delay={0.3 + index * 0.1}
                isActive={activeStep === index + 1}
                onHover={() => setActiveStep(index + 1)}
              />
            ))}
          </div>

          {/* Right: Stats Grid + Features */}
          <div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {stats.map((stat, index) => (
                <StatCard
                  key={stat.label}
                  {...stat}
                  delay={0.4 + index * 0.1}
                />
              ))}
            </div>

            {/* Feature List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-slate-50 rounded-3xl p-6"
            >
              <h4 className="text-sm font-medium text-slate-400 uppercase tracking-wider mb-4">
                Key Capabilities
              </h4>
              <div className="grid grid-cols-1 gap-1">
                {features.map((feature, index) => (
                  <FeatureCard
                    key={feature.title}
                    {...feature}
                    delay={0.7 + index * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900" />

          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }} />

          <div className="relative p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3">
                See the platform in action
              </h3>
              <p className="text-slate-400 max-w-lg">
                Schedule a personalized demo and discover how leading transport companies
                are revolutionizing their claims management.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="group px-8 py-4 rounded-full bg-white text-slate-900 font-medium hover:bg-slate-100 transition-all flex items-center gap-2">
                Book a Demo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-full border border-slate-600 text-white font-medium hover:bg-white/10 transition-colors">
                View Pricing
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
