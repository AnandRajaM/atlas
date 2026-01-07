"use client"

import { motion } from "framer-motion"
import {
    LogOut,
    User,
    Bell,
    Settings,
    ChevronDown,
    Shield,
    Building
} from "lucide-react"
import { useState } from "react"
import { useAuth, type UserRole } from "@/lib/auth-context"

interface DashboardHeaderProps {
    currentView: UserRole
    onViewChange: (view: UserRole) => void
}

export function DashboardHeader({ currentView, onViewChange }: DashboardHeaderProps) {
    const { user, logout } = useAuth()
    const [showUserMenu, setShowUserMenu] = useState(false)

    const isManager = user?.role === "manager"

    return (
        <motion.header
            className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
            <div className="max-w-[1920px] mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo & Title */}
                    <div className="flex items-center gap-4">
                        <motion.div
                            className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-800"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Shield className="w-5 h-5 text-white" />
                        </motion.div>
                        <div>
                            <h1 className="text-xl font-semibold text-slate-800">Atlas Command Center</h1>
                            <p className="text-slate-500 text-xs">Intelligent Debt Recovery Platform</p>
                        </div>
                    </div>

                    {/* View Switcher (Manager only) */}
                    {isManager && (
                        <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl p-1">
                            <button
                                onClick={() => onViewChange("manager")}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentView === "manager"
                                    ? "bg-white text-slate-800 border border-slate-200 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                <Shield className="w-4 h-4" />
                                Manager View
                            </button>
                            <button
                                onClick={() => onViewChange("agency")}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${currentView === "agency"
                                    ? "bg-white text-slate-800 border border-slate-200 shadow-sm"
                                    : "text-slate-500 hover:text-slate-700"
                                    }`}
                            >
                                <Building className="w-4 h-4" />
                                Agency View
                            </button>
                        </div>
                    )}

                    {/* Right side */}
                    <div className="flex items-center gap-3">
                        {/* Notifications */}
                        <motion.button
                            className="relative p-2.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Bell className="w-5 h-5 text-slate-600" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
                        </motion.button>

                        {/* Settings */}
                        <motion.button
                            className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 transition-colors"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Settings className="w-5 h-5 text-slate-600" />
                        </motion.button>

                        {/* User Menu */}
                        <div className="relative">
                            <motion.button
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                className="flex items-center gap-3 px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 transition-colors"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800">
                                    <User className="w-4 h-4 text-white" />
                                </div>
                                <div className="text-left hidden md:block">
                                    <p className="text-slate-800 text-sm font-medium">{user?.name}</p>
                                    <p className="text-slate-500 text-xs capitalize">{user?.role}</p>
                                </div>
                                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${showUserMenu ? "rotate-180" : ""}`} />
                            </motion.button>

                            {/* Dropdown */}
                            {showUserMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden"
                                >
                                    <div className="p-3 border-b border-slate-100">
                                        <p className="text-slate-800 font-medium">{user?.name}</p>
                                        <p className="text-slate-500 text-sm">{user?.email}</p>
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="w-full flex items-center gap-2 px-3 py-2.5 text-red-600 hover:bg-red-50 transition-colors"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        Sign Out
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.header>
    )
}
