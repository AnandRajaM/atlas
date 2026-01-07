"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, Clock, AlertCircle, ArrowRight, User } from "lucide-react"
import { GlassCard } from "./glass-card"

interface TimelineEvent {
    id: string
    caseId: string
    debtor: string
    status: "assigned" | "in-progress" | "escalated" | "payment-plan" | "paid" | "sla-breach"
    timestamp: string
    agent?: string
    amount?: string
}

const statusConfig = {
    assigned: { icon: User, color: "text-slate-500", bg: "bg-slate-100", label: "Assigned" },
    "in-progress": { icon: Clock, color: "text-cyan-600", bg: "bg-cyan-50", label: "In Progress" },
    escalated: { icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50", label: "Escalated" },
    "payment-plan": { icon: Clock, color: "text-purple-600", bg: "bg-purple-50", label: "Payment Plan" },
    paid: { icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50", label: "Paid" },
    "sla-breach": { icon: AlertCircle, color: "text-red-600", bg: "bg-red-50", label: "SLA Breach" },
}

const initialEvents: TimelineEvent[] = [
    { id: "1", caseId: "CASE-2847", debtor: "Tata Motors", status: "paid", timestamp: "2 min ago", amount: "₹37.5L" },
    { id: "2", caseId: "CASE-2846", debtor: "Wipro Technologies", status: "payment-plan", timestamp: "8 min ago", agent: "Priya S." },
    { id: "3", caseId: "CASE-2845", debtor: "Reliance Industries", status: "sla-breach", timestamp: "15 min ago" },
    { id: "4", caseId: "CASE-2844", debtor: "HCL Technologies", status: "in-progress", timestamp: "23 min ago", agent: "Rahul V." },
    { id: "5", caseId: "CASE-2843", debtor: "Bharti Airtel", status: "escalated", timestamp: "31 min ago" },
    { id: "6", caseId: "CASE-2842", debtor: "Tech Mahindra", status: "assigned", timestamp: "45 min ago", agent: "Anjali K." },
]

const newEventsPool: Omit<TimelineEvent, "id" | "timestamp">[] = [
    { caseId: "CASE-2848", debtor: "Infosys Ltd", status: "paid", amount: "₹56.3L" },
    { caseId: "CASE-2849", debtor: "Larsen & Toubro", status: "in-progress", agent: "Vikram D." },
    { caseId: "CASE-2850", debtor: "Hindustan Unilever", status: "assigned", agent: "Neha W." },
    { caseId: "CASE-2851", debtor: "ICICI Bank", status: "sla-breach" },
    { caseId: "CASE-2852", debtor: "Axis Bank", status: "payment-plan", agent: "Deepak L." },
]

export function AuditTrail() {
    const [events, setEvents] = useState<TimelineEvent[]>(initialEvents)
    const [newEventIndex, setNewEventIndex] = useState(0)

    // Simulate real-time updates
    useEffect(() => {
        const interval = setInterval(() => {
            const newEventData = newEventsPool[newEventIndex % newEventsPool.length]
            const newEvent: TimelineEvent = {
                ...newEventData,
                id: `new-${Date.now()}`,
                timestamp: "Just now",
            }

            setEvents((prev) => [newEvent, ...prev.slice(0, 7)])
            setNewEventIndex((prev) => prev + 1)
        }, 8000)

        return () => clearInterval(interval)
    }, [newEventIndex])

    return (
        <GlassCard glowColor="emerald" delay={0.6}>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-semibold text-slate-800">Live Audit Trail</h3>
                    <p className="text-slate-500 text-sm mt-1">Real-time case status updates</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-emerald-600 text-xs font-medium">Live</span>
                </div>
            </div>

            {/* Timeline */}
            <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-[21px] top-0 bottom-0 w-px bg-gradient-to-b from-slate-200 via-slate-200 to-transparent" />

                <div className="space-y-1 max-h-[450px] overflow-y-auto">
                    <AnimatePresence initial={false}>
                        {events.map((event, index) => {
                            const config = statusConfig[event.status]
                            const Icon = config.icon
                            const isSLABreach = event.status === "sla-breach"

                            return (
                                <motion.div
                                    key={event.id}
                                    layout
                                    initial={{ opacity: 0, x: -50, height: 0 }}
                                    animate={{ opacity: 1, x: 0, height: "auto" }}
                                    exit={{ opacity: 0, x: 50, height: 0 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 30,
                                    }}
                                    className="relative"
                                >
                                    <div
                                        className={`flex items-start gap-4 p-3 rounded-xl transition-colors ${isSLABreach ? "bg-red-50" : "hover:bg-slate-50"
                                            } ${isSLABreach ? "border border-red-200" : ""}`}
                                    >
                                        {/* Status icon */}
                                        <motion.div
                                            className={`relative z-10 p-2 rounded-xl ${config.bg}`}
                                            initial={index === 0 ? { scale: 0 } : {}}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", delay: 0.1 }}
                                        >
                                            <Icon className={`w-4 h-4 ${config.color}`} />
                                        </motion.div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-slate-500 font-mono text-xs">{event.caseId}</span>
                                                <ArrowRight className="w-3 h-3 text-slate-400" />
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${config.bg} ${config.color}`}>
                                                    {config.label}
                                                </span>
                                            </div>
                                            <p className="text-slate-800 font-medium text-sm truncate">{event.debtor}</p>
                                            <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                                                <span>{event.timestamp}</span>
                                                {event.agent && <span>• Agent: {event.agent}</span>}
                                                {event.amount && <span className="text-emerald-600">• {event.amount}</span>}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </GlassCard>
    )
}
