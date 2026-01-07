"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface GlassCardProps {
    children: React.ReactNode
    className?: string
    glowColor?: "emerald" | "cyan" | "red" | "amber" | "purple"
    intensity?: "subtle" | "medium" | "strong"
    hover?: boolean
    delay?: number
}

const glowConfigs = {
    emerald: {
        glow: "from-emerald-100/50 via-emerald-50/20 to-transparent",
        border: "border-slate-200 hover:border-slate-300",
        innerGlow: "bg-emerald-50/30",
    },
    cyan: {
        glow: "from-cyan-100/50 via-cyan-50/20 to-transparent",
        border: "border-slate-200 hover:border-slate-300",
        innerGlow: "bg-cyan-50/30",
    },
    red: {
        glow: "from-red-100/50 via-red-50/20 to-transparent",
        border: "border-slate-200 hover:border-slate-300",
        innerGlow: "bg-red-50/30",
    },
    amber: {
        glow: "from-amber-100/50 via-amber-50/20 to-transparent",
        border: "border-slate-200 hover:border-slate-300",
        innerGlow: "bg-amber-50/30",
    },
    purple: {
        glow: "from-purple-100/50 via-purple-50/20 to-transparent",
        border: "border-slate-200 hover:border-slate-300",
        innerGlow: "bg-purple-50/30",
    },
}

export function GlassCard({
    children,
    className,
    glowColor = "emerald",
    intensity = "medium",
    hover = true,
    delay = 0,
}: GlassCardProps) {
    const config = glowConfigs[glowColor]

    return (
        <motion.div
            className={cn("relative group", className)}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay,
            }}
        >
            {/* Main card */}
            <div
                className={cn(
                    "relative overflow-hidden rounded-xl border transition-all duration-300",
                    "bg-white shadow-sm",
                    config.border,
                    hover && "hover:shadow-md hover:-translate-y-0.5"
                )}
            >
                {/* Top border accent */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

                {/* Content */}
                <div className="relative p-6">
                    {children}
                </div>
            </div>
        </motion.div>
    )
}
