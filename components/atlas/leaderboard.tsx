"use client"

import { motion } from "framer-motion"
import { Trophy, Medal, TrendingUp, IndianRupee } from "lucide-react"
import { GlassCard } from "./glass-card"

interface AgencyData {
    rank: number
    name: string
    collected: string
    collectedValue: number
    recoveryRate: number
    casesResolved: number
    trend: "up" | "down" | "stable"
}

const agencies: AgencyData[] = [
    { rank: 1, name: "Tata Recovery Services", collected: "₹20Cr", collectedValue: 200000000, recoveryRate: 87, casesResolved: 342, trend: "up" },
    { rank: 2, name: "Reliance Collections", collected: "₹16Cr", collectedValue: 160000000, recoveryRate: 82, casesResolved: 287, trend: "up" },
    { rank: 3, name: "Birla Financial Recovery", collected: "₹13Cr", collectedValue: 130000000, recoveryRate: 79, casesResolved: 234, trend: "stable" },
    { rank: 4, name: "Mahindra Debt Solutions", collected: "₹11Cr", collectedValue: 110000000, recoveryRate: 74, casesResolved: 198, trend: "down" },
    { rank: 5, name: "Bajaj Collections", collected: "₹9Cr", collectedValue: 90000000, recoveryRate: 71, casesResolved: 156, trend: "up" },
    { rank: 6, name: "Adani Recovery Group", collected: "₹7.5Cr", collectedValue: 75000000, recoveryRate: 68, casesResolved: 134, trend: "stable" },
    { rank: 7, name: "Godrej Financial Services", collected: "₹6Cr", collectedValue: 60000000, recoveryRate: 65, casesResolved: 112, trend: "down" },
    { rank: 8, name: "Wipro Collections", collected: "₹4.8Cr", collectedValue: 48000000, recoveryRate: 62, casesResolved: 89, trend: "stable" },
]

const rankStyles = {
    1: { bg: "bg-gradient-to-r from-amber-500 to-yellow-500", shadow: "shadow-amber-500/20" },
    2: { bg: "bg-gradient-to-r from-slate-400 to-slate-300", shadow: "shadow-slate-400/20" },
    3: { bg: "bg-gradient-to-r from-amber-700 to-amber-600", shadow: "shadow-amber-700/20" },
}

export function Leaderboard() {
    const maxCollected = Math.max(...agencies.map((a) => a.collectedValue))

    return (
        <GlassCard glowColor="amber" delay={0.7}>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-amber-50">
                        <Trophy className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-slate-800">Agency Leaderboard</h3>
                        <p className="text-slate-500 text-sm">Monthly recovery performance rankings</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-2xl font-bold text-slate-800">₹87Cr</p>
                    <p className="text-slate-500 text-xs">Total Recovered</p>
                </div>
            </div>

            {/* Leaderboard entries */}
            <div className="space-y-3">
                {agencies.map((agency, index) => {
                    const barWidth = (agency.collectedValue / maxCollected) * 100
                    const isTopThree = agency.rank <= 3
                    const rankStyle = rankStyles[agency.rank as keyof typeof rankStyles]

                    return (
                        <motion.div
                            key={agency.name}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.08 }}
                            className={`relative flex items-center gap-4 p-4 rounded-xl transition-all hover:bg-slate-50 ${isTopThree ? "bg-slate-50" : ""
                                }`}
                        >
                            {/* Rank badge */}
                            <div
                                className={`flex items-center justify-center w-10 h-10 rounded-xl font-bold text-sm ${isTopThree
                                    ? `${rankStyle.bg} text-white shadow-md ${rankStyle.shadow}`
                                    : "bg-slate-100 text-slate-500"
                                    }`}
                            >
                                {isTopThree ? (
                                    agency.rank === 1 ? (
                                        <Trophy className="w-5 h-5" />
                                    ) : (
                                        <Medal className="w-5 h-5" />
                                    )
                                ) : (
                                    `#${agency.rank}`
                                )}
                            </div>

                            {/* Agency info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-slate-800 font-semibold truncate">{agency.name}</span>
                                    {agency.trend === "up" && (
                                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                                    )}
                                </div>

                                {/* Progress bar */}
                                <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <motion.div
                                        className={`h-full rounded-full ${isTopThree
                                            ? "bg-gradient-to-r from-amber-500 to-amber-400"
                                            : "bg-gradient-to-r from-cyan-500 to-cyan-400"
                                            }`}
                                        initial={{ width: 0 }}
                                        animate={{ width: `${barWidth}%` }}
                                        transition={{ duration: 0.8, delay: index * 0.1 }}
                                    />
                                </div>

                                {/* Stats */}
                                <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                                    <span>{agency.casesResolved} cases</span>
                                    <span>•</span>
                                    <span className="text-emerald-600">{agency.recoveryRate}% rate</span>
                                </div>
                            </div>

                            {/* Amount */}
                            <div className="text-right">
                                <div className="flex items-center gap-1 text-lg font-bold text-slate-800">
                                    <IndianRupee className="w-4 h-4 text-emerald-600" />
                                    {agency.collected.replace("₹", "")}
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </GlassCard>
    )
}
