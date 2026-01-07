"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Eye, EyeOff, Lock, Mail, AlertCircle, Loader2 } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface LoginPortalProps {
    isOpen: boolean
    onClose: () => void
    onLoginSuccess: () => void
}

export function LoginPortal({ isOpen, onClose, onLoginSuccess }: LoginPortalProps) {
    const { login, isLoading } = useAuth()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")
    const [isExiting, setIsExiting] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (!email || !password) {
            setError("Please fill in all fields")
            return
        }

        const success = await login(email, password)

        if (success) {
            setIsExiting(true)
            setTimeout(() => {
                onLoginSuccess()
            }, 600)
        } else {
            setError("Invalid credentials. Try manager@fedex.com / manager123")
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {/* Backdrop with blur */}
                    <motion.div
                        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Animated background particles */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="absolute w-1 h-1 bg-emerald-500/30 rounded-full"
                                initial={{
                                    x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1920),
                                    y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1080),
                                }}
                                animate={{
                                    y: [null, -100],
                                    opacity: [0, 1, 0],
                                }}
                                transition={{
                                    duration: 3 + Math.random() * 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 2,
                                }}
                            />
                        ))}
                    </div>

                    {/* Login Card */}
                    <motion.div
                        className="relative z-10 w-full max-w-md mx-4"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={
                            isExiting
                                ? { scale: 1.1, opacity: 0, y: -20 }
                                : { scale: 1, opacity: 1, y: 0 }
                        }
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 30,
                        }}
                    >
                        {/* Glassmorphic card */}
                        <div className="relative rounded-2xl overflow-hidden">
                            {/* Glow effects */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-emerald-500/20 rounded-2xl blur-xl opacity-75" />
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-2xl rounded-2xl border border-white/10" />

                            <div className="relative p-8">
                                {/* Logo/Header */}
                                <div className="text-center mb-8">
                                    <motion.div
                                        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 mb-4"
                                        animate={{
                                            boxShadow: [
                                                "0 0 20px rgba(16, 185, 129, 0.3)",
                                                "0 0 40px rgba(16, 185, 129, 0.5)",
                                                "0 0 20px rgba(16, 185, 129, 0.3)",
                                            ],
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <Lock className="w-8 h-8 text-white" />
                                    </motion.div>
                                    <h2 className="text-2xl font-bold text-white mb-2">
                                        Onyx Command Center
                                    </h2>
                                    <p className="text-slate-400 text-sm">
                                        Secure access to debt recovery analytics
                                    </p>
                                </div>

                                {/* Login Form */}
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Email Field */}
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-xl blur opacity-0 group-focus-within:opacity-100 transition-opacity" />
                                        <div className="relative flex items-center">
                                            <Mail className="absolute left-4 w-5 h-5 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="Email address"
                                                className="w-full pl-12 pr-4 py-3.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Password Field */}
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-xl blur opacity-0 group-focus-within:opacity-100 transition-opacity" />
                                        <div className="relative flex items-center">
                                            <Lock className="absolute left-4 w-5 h-5 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Password"
                                                className="w-full pl-12 pr-12 py-3.5 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 transition-all"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 text-slate-500 hover:text-slate-300 transition-colors"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="w-5 h-5" />
                                                ) : (
                                                    <Eye className="w-5 h-5" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Error Message */}
                                    <AnimatePresence>
                                        {error && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm"
                                            >
                                                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                                {error}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {/* Submit Button */}
                                    <motion.button
                                        type="submit"
                                        disabled={isLoading}
                                        className="relative w-full py-3.5 rounded-xl font-semibold text-white overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600" />
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="relative flex items-center justify-center gap-2">
                                            {isLoading ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    Authenticating...
                                                </>
                                            ) : (
                                                "Access Dashboard"
                                            )}
                                        </span>
                                    </motion.button>
                                </form>

                                {/* Demo Credentials */}
                                <div className="mt-6 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30">
                                    <p className="text-slate-500 text-xs text-center mb-2">Demo Credentials</p>
                                    <div className="space-y-1 text-xs text-slate-400 text-center">
                                        <p><span className="text-emerald-400">Manager:</span> manager@fedex.com / manager123</p>
                                        <p><span className="text-cyan-400">Agency:</span> agency@collections.com / agency123</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
