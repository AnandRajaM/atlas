"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    FileText,
    Clock,
    CheckCircle,
    AlertTriangle,
    Phone,
    Mail,
    MessageSquare,
    ChevronRight,
    IndianRupee,
    Calendar
} from "lucide-react"
import { GlassCard } from "./glass-card"

interface AssignedCase {
    id: string
    debtor: string
    company: string
    amount: string
    dueDate: string
    daysOverdue: number
    status: "new" | "contacted" | "negotiating" | "payment-plan" | "escalated"
    priority: "high" | "medium" | "low"
    lastAction?: string
    nextAction?: string
}

const assignedCases: AssignedCase[] = [
    {
        id: "CASE-3001",
        debtor: "Rajesh Kapoor",
        company: "Tata Motors",
        amount: "₹37.5L",
        dueDate: "Dec 15, 2025",
        daysOverdue: 22,
        status: "new",
        priority: "high",
        nextAction: "Initial contact call",
    },
    {
        id: "CASE-3002",
        debtor: "Sunita Reddy",
        company: "Wipro Technologies",
        amount: "₹19.8L",
        dueDate: "Dec 28, 2025",
        daysOverdue: 9,
        status: "contacted",
        priority: "medium",
        lastAction: "Left voicemail on Jan 2",
        nextAction: "Follow-up email",
    },
    {
        id: "CASE-3003",
        debtor: "Amit Patel",
        company: "Tech Mahindra",
        amount: "₹55.7L",
        dueDate: "Nov 30, 2025",
        daysOverdue: 37,
        status: "negotiating",
        priority: "high",
        lastAction: "Discussed payment options",
        nextAction: "Send payment plan proposal",
    },
    {
        id: "CASE-3004",
        debtor: "Kavitha Nair",
        company: "HCL Technologies",
        amount: "₹28.9L",
        dueDate: "Jan 3, 2026",
        daysOverdue: 3,
        status: "contacted",
        priority: "low",
        lastAction: "Initial email sent",
        nextAction: "Await response",
    },
    {
        id: "CASE-3005",
        debtor: "Vikram Singh",
        company: "Reliance Industries",
        amount: "₹74.1L",
        dueDate: "Oct 15, 2025",
        daysOverdue: 83,
        status: "escalated",
        priority: "high",
        lastAction: "Legal notice sent",
        nextAction: "Await legal team update",
    },
    {
        id: "CASE-3006",
        debtor: "Meera Sharma",
        company: "Larsen & Toubro",
        amount: "₹43.5L",
        dueDate: "Dec 20, 2025",
        daysOverdue: 17,
        status: "payment-plan",
        priority: "medium",
        lastAction: "Payment plan agreed - 6 months",
        nextAction: "First payment due Jan 15",
    },
]

const statusConfig = {
    new: { label: "New", color: "text-slate-600", bg: "bg-slate-100" },
    contacted: { label: "Contacted", color: "text-cyan-600", bg: "bg-cyan-50" },
    negotiating: { label: "Negotiating", color: "text-amber-600", bg: "bg-amber-50" },
    "payment-plan": { label: "Payment Plan", color: "text-emerald-600", bg: "bg-emerald-50" },
    escalated: { label: "Escalated", color: "text-red-600", bg: "bg-red-50" },
}

const priorityColors = {
    high: "border-l-red-500",
    medium: "border-l-amber-500",
    low: "border-l-slate-400",
}

export function AgencyWorkload() {
    const [expandedCase, setExpandedCase] = useState<string | null>(null)
    const [filter, setFilter] = useState<"all" | AssignedCase["status"]>("all")

    const filteredCases = assignedCases.filter(
        (c) => filter === "all" || c.status === filter
    )

    const stats = {
        total: assignedCases.length,
        totalValue: "₹2.6Cr",
        overdue30: assignedCases.filter((c) => c.daysOverdue >= 30).length,
        paymentPlans: assignedCases.filter((c) => c.status === "payment-plan").length,
    }

    return (
        <div className="space-y-6">
            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Assigned Cases", value: stats.total, icon: FileText, color: "cyan" },
                    { label: "Total Value", value: stats.totalValue, icon: IndianRupee, color: "emerald" },
                    { label: "30+ Days Overdue", value: stats.overdue30, icon: AlertTriangle, color: "red" },
                    { label: "Payment Plans", value: stats.paymentPlans, icon: CheckCircle, color: "purple" },
                ].map((stat, i) => (
                    <GlassCard key={stat.label} glowColor={stat.color as "cyan"} delay={i * 0.1}>
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl bg-${stat.color}-50`}>
                                <stat.icon className={`w-5 h-5 text-${stat.color}-600`} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                                <p className="text-slate-500 text-xs">{stat.label}</p>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>

            {/* Case List */}
            <GlassCard glowColor="cyan" delay={0.4}>
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-xl font-semibold text-slate-800">Your Workload</h3>
                        <p className="text-slate-500 text-sm mt-1">Assigned cases for recovery</p>
                    </div>

                    {/* Filter tabs */}
                    <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
                        {["all", "new", "contacted", "negotiating", "payment-plan", "escalated"].map((s) => (
                            <button
                                key={s}
                                onClick={() => setFilter(s as typeof filter)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === s
                                    ? "bg-white text-slate-800 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                {s === "all" ? "All" : s === "payment-plan" ? "Payment Plan" : s.charAt(0).toUpperCase() + s.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cases */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filteredCases.map((caseItem, index) => (
                            <motion.div
                                key={caseItem.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: index * 0.05 }}
                                className={`border-l-4 ${priorityColors[caseItem.priority]} rounded-xl bg-slate-50 overflow-hidden`}
                            >
                                {/* Header */}
                                <button
                                    onClick={() => setExpandedCase(expandedCase === caseItem.id ? null : caseItem.id)}
                                    className="w-full p-4 flex items-center justify-between hover:bg-slate-100 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-slate-800 font-semibold">{caseItem.debtor}</span>
                                                <span className="text-slate-500 text-sm">• {caseItem.company}</span>
                                            </div>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-slate-500 font-mono text-xs">{caseItem.id}</span>
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusConfig[caseItem.status].bg} ${statusConfig[caseItem.status].color}`}>
                                                    {statusConfig[caseItem.status].label}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <p className="text-slate-800 font-bold">{caseItem.amount}</p>
                                            <p className={`text-xs ${caseItem.daysOverdue > 30 ? "text-red-600" : "text-slate-500"}`}>
                                                {caseItem.daysOverdue} days overdue
                                            </p>
                                        </div>
                                        <motion.div
                                            animate={{ rotate: expandedCase === caseItem.id ? 90 : 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ChevronRight className="w-5 h-5 text-slate-400" />
                                        </motion.div>
                                    </div>
                                </button>

                                {/* Expanded content */}
                                <AnimatePresence>
                                    {expandedCase === caseItem.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="border-t border-slate-200"
                                        >
                                            <div className="p-4 space-y-4">
                                                {/* Timeline info */}
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Calendar className="w-4 h-4 text-slate-400" />
                                                        <span className="text-slate-500">Due:</span>
                                                        <span className="text-slate-800">{caseItem.dueDate}</span>
                                                    </div>
                                                    {caseItem.lastAction && (
                                                        <div className="flex items-center gap-2 text-sm">
                                                            <Clock className="w-4 h-4 text-slate-400" />
                                                            <span className="text-slate-500">Last:</span>
                                                            <span className="text-slate-800">{caseItem.lastAction}</span>
                                                        </div>
                                                    )}
                                                </div>

                                                {caseItem.nextAction && (
                                                    <div className="p-3 bg-cyan-50 border border-cyan-200 rounded-lg">
                                                        <p className="text-xs text-cyan-700 font-medium mb-1">Next Action Required</p>
                                                        <p className="text-slate-800 text-sm">{caseItem.nextAction}</p>
                                                    </div>
                                                )}

                                                {/* Action buttons */}
                                                <div className="flex items-center gap-2">
                                                    <button className="flex items-center gap-2 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium transition-colors">
                                                        <Phone className="w-4 h-4" />
                                                        Call
                                                    </button>
                                                    <button className="flex items-center gap-2 px-4 py-2 bg-cyan-50 hover:bg-cyan-100 text-cyan-700 rounded-lg text-sm font-medium transition-colors">
                                                        <Mail className="w-4 h-4" />
                                                        Email
                                                    </button>
                                                    <button className="flex items-center gap-2 px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-sm font-medium transition-colors">
                                                        <MessageSquare className="w-4 h-4" />
                                                        Add Note
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </GlassCard>
        </div>
    )
}
