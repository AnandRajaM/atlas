"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, IndianRupee, Clock, Users, Target } from "lucide-react"
import { GlassCard } from "./glass-card"

interface KPIData {
    label: string
    value: string
    change: number
    trend: "up" | "down"
    icon: React.ReactNode
    sparkline: number[]
    color: "emerald" | "cyan" | "amber" | "purple"
}

const kpiData: KPIData[] = [
    {
        label: "Total Recovery Rate",
        value: "78.4%",
        change: 12.5,
        trend: "up",
        icon: <Target className="w-5 h-5" />,
        sparkline: [45, 52, 48, 61, 58, 72, 78],
        color: "emerald",
    },
    {
        label: "Collected This Month",
        value: "₹20Cr",
        change: 8.3,
        trend: "up",
        icon: <IndianRupee className="w-5 h-5" />,
        sparkline: [30, 45, 38, 52, 48, 62, 68],
        color: "cyan",
    },
    {
        label: "Aging Debt (90+ days)",
        value: "₹7.4Cr",
        change: -15.2,
        trend: "down",
        icon: <Clock className="w-5 h-5" />,
        sparkline: [78, 72, 68, 62, 58, 52, 45],
        color: "amber",
    },
    {
        label: "Active Accounts",
        value: "1,247",
        change: 5.7,
        trend: "up",
        icon: <Users className="w-5 h-5" />,
        sparkline: [40, 42, 45, 48, 52, 55, 58],
        color: "purple",
    },
]

function Sparkline({ data, color }: { data: number[]; color: string }) {
    const max = Math.max(...data)
    const min = Math.min(...data)
    const range = max - min || 1

    const points = data
        .map((value, index) => {
            const x = (index / (data.length - 1)) * 100
            const y = 100 - ((value - min) / range) * 100
            return `${x},${y}`
        })
        .join(" ")

    const colorClasses: Record<string, string> = {
        emerald: "stroke-emerald-500",
        cyan: "stroke-cyan-500",
        amber: "stroke-amber-500",
        purple: "stroke-purple-500",
    }

    return (
        <svg
            viewBox="0 0 100 100"
            className="w-full h-12"
            preserveAspectRatio="none"
        >
            <defs>
                <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
            </defs>
            <polyline
                points={points}
                fill="none"
                className={colorClasses[color]}
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export function KPICards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpiData.map((kpi, index) => (
                <GlassCard key={kpi.label} glowColor={kpi.color} delay={index * 0.1}>
                    <div className="flex items-start justify-between mb-4">
                        <div
                            className={`p-2 rounded-xl ${kpi.color === "emerald"
                                ? "bg-emerald-50 text-emerald-600"
                                : kpi.color === "cyan"
                                    ? "bg-cyan-50 text-cyan-600"
                                    : kpi.color === "amber"
                                        ? "bg-amber-50 text-amber-600"
                                        : "bg-purple-50 text-purple-600"
                                }`}
                        >
                            {kpi.icon}
                        </div>
                        <div
                            className={`flex items-center gap-1 text-sm font-medium ${kpi.trend === "up" ? "text-emerald-600" : "text-red-600"
                                }`}
                        >
                            {kpi.trend === "up" ? (
                                <TrendingUp className="w-4 h-4" />
                            ) : (
                                <TrendingDown className="w-4 h-4" />
                            )}
                            {Math.abs(kpi.change)}%
                        </div>
                    </div>

                    <div className="mb-3">
                        <motion.p
                            className="text-3xl font-semibold text-slate-800"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                        >
                            {kpi.value}
                        </motion.p>
                        <p className="text-slate-500 text-sm mt-1">{kpi.label}</p>
                    </div>

                    <Sparkline data={kpi.sparkline} color={kpi.color} />
                </GlassCard>
            ))}
        </div>
    )
}
