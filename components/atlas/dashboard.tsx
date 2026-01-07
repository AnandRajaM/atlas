"use client"

import { useState } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import { useAuth, type UserRole } from "@/lib/auth-context"
import { DashboardHeader } from "./dashboard-header"
import { KPICards } from "./kpi-cards"
import { WorldMap } from "./world-map"
import { AIInsights } from "./ai-insights"
import { AuditTrail } from "./audit-trail"
import { Leaderboard } from "./leaderboard"
import { AgencyWorkload } from "./agency-workload"

interface DashboardProps {
    onExit: () => void
}

export function Dashboard({ onExit }: DashboardProps) {
    const { user, logout } = useAuth()
    const [currentView, setCurrentView] = useState<UserRole>(user?.role || "agency")

    const handleLogout = () => {
        logout()
        onExit()
    }

    // Staggered animation variants for dashboard tiles
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
        exit: {
            opacity: 0,
            transition: {
                staggerChildren: 0.05,
                staggerDirection: -1,
            },
        },
    }

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 50, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring" as const,
                stiffness: 100,
                damping: 15,
            },
        },
        exit: {
            opacity: 0,
            y: 30,
            scale: 0.95,
        },
    }

    return (
        <motion.div
            className="min-h-screen bg-slate-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            {/* Clean light background */}
            <div className="fixed inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10">
                <DashboardHeader
                    currentView={currentView}
                    onViewChange={setCurrentView}
                />

                <main className="max-w-[1920px] mx-auto px-6 py-8">
                    <AnimatePresence mode="wait">
                        {/* Manager View */}
                        {currentView === "manager" && user?.role === "manager" && (
                            <motion.div
                                key="manager-view"
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="space-y-8"
                            >
                                {/* KPI Cards */}
                                <motion.div variants={itemVariants}>
                                    <KPICards />
                                </motion.div>

                                {/* Main Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    {/* World Map - spans 2 columns */}
                                    <motion.div variants={itemVariants} className="lg:col-span-2">
                                        <WorldMap />
                                    </motion.div>

                                    {/* Audit Trail */}
                                    <motion.div variants={itemVariants}>
                                        <AuditTrail />
                                    </motion.div>
                                </div>

                                {/* AI Insights & Leaderboard */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    <motion.div variants={itemVariants}>
                                        <AIInsights />
                                    </motion.div>
                                    <motion.div variants={itemVariants}>
                                        <Leaderboard />
                                    </motion.div>
                                </div>
                            </motion.div>
                        )}

                        {/* Agency View */}
                        {(currentView === "agency" || user?.role === "agency") && (
                            <motion.div
                                key="agency-view"
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                            >
                                <motion.div variants={itemVariants}>
                                    {user?.role === "agency" && (
                                        <div className="mb-6 p-4 bg-slate-100 border border-slate-200 rounded-xl">
                                            <p className="text-slate-700 font-medium">
                                                Welcome back, {user.name}
                                            </p>
                                            <p className="text-slate-500 text-sm mt-1">
                                                {user.agency} • Agency Portal
                                            </p>
                                        </div>
                                    )}
                                    <AgencyWorkload />
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>

            {/* Exit button for going back to landing page */}
            <motion.button
                onClick={handleLogout}
                className="fixed bottom-6 right-6 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-slate-800 hover:border-slate-300 transition-all z-50 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                ← Back to Site
            </motion.button>
        </motion.div>
    )
}
