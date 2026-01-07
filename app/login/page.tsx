"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Eye, EyeOff, Lock, Mail, AlertCircle, Loader2, Compass } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

function LoginPageContent() {
    const { login, isLoading, isAuthenticated } = useAuth()
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        if (isAuthenticated) {
            router.push("/dashboard")
        }
    }, [isAuthenticated, router])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (!email || !password) {
            setError("Please fill in all fields")
            return
        }

        const success = await login(email, password)

        if (success) {
            router.push("/dashboard")
        } else {
            setError("Invalid credentials. Try manager@fedex.com / manager123")
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center relative overflow-hidden">
            {/* Clean light background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-slate-100" />

            {/* Subtle grid pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), 
                           linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)`,
                    backgroundSize: "60px 60px"
                }}
            />

            {/* Login Card */}
            <motion.div
                className="relative z-10 w-full max-w-md mx-4"
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
                {/* Clean minimal card */}
                <div className="relative">
                    {/* Card surface */}
                    <div className="relative bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
                        <div className="relative p-10">
                            {/* Logo/Header */}
                            <div className="text-center mb-10">
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-slate-100 border border-slate-200 mb-6">
                                    <Compass className="w-8 h-8 text-slate-700" />
                                </div>
                                <h2 className="text-2xl font-semibold text-slate-800 mb-3 tracking-tight">
                                    Atlas Command Center
                                </h2>
                                <p className="text-slate-500 text-sm">
                                    Enterprise Debt Recovery Platform
                                </p>
                            </div>

                            {/* Login Form */}
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Email Field */}
                                <div className="relative group">
                                    <div className="relative flex items-center">
                                        <Mail className="absolute left-4 w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors duration-300" />
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Email address"
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition-all duration-300"
                                        />
                                    </div>
                                </div>

                                {/* Password Field */}
                                <div className="relative group">
                                    <div className="relative flex items-center">
                                        <Lock className="absolute left-4 w-5 h-5 text-slate-400 group-focus-within:text-slate-600 transition-colors duration-300" />
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Password"
                                            className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition-all duration-300"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 text-slate-400 hover:text-slate-600 transition-colors"
                                        >
                                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                        </button>
                                    </div>
                                </div>

                                {/* Error Message */}
                                <AnimatePresence>
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10, height: 0 }}
                                            animate={{ opacity: 1, y: 0, height: "auto" }}
                                            exit={{ opacity: 0, y: -10, height: 0 }}
                                            className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm"
                                        >
                                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                            {error}
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={isLoading}
                                    className="relative w-full py-4 rounded-xl font-semibold text-white bg-slate-800 hover:bg-slate-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                >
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
                            <div className="mt-8 p-5 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-slate-500 text-xs text-center mb-3 uppercase tracking-wider font-medium">Demo Credentials</p>
                                <div className="space-y-2 text-xs text-slate-500 text-center">
                                    <p><span className="text-slate-700 font-medium">Manager:</span> manager@fedex.com / manager123</p>
                                    <p><span className="text-slate-700 font-medium">Agency:</span> agency@collections.com / agency123</p>
                                </div>
                            </div>

                            {/* Back to home */}
                            <div className="mt-6 text-center">
                                <a
                                    href="/"
                                    className="text-slate-500 hover:text-slate-700 text-sm transition-colors"
                                >
                                    ← Back to home
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

export default function LoginPage() {
    return <LoginPageContent />
}
