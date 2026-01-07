"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Dashboard } from "@/components/atlas/dashboard"

function DashboardPageContent() {
    const { isAuthenticated, isLoading, logout } = useAuth()
    const router = useRouter()

    useEffect(() => {
        // If not authenticated and not loading, redirect to login
        if (!isLoading && !isAuthenticated) {
            router.push("/login")
        }
    }, [isAuthenticated, isLoading, router])

    const handleExit = () => {
        logout()
        router.push("/")
    }

    if (isLoading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-2 border-slate-200 border-t-slate-600 rounded-full animate-spin" />
                    <p className="text-slate-500 text-sm">Loading Atlas Command Center...</p>
                </div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return null
    }

    return <Dashboard onExit={handleExit} />
}

export default function DashboardPage() {
    return <DashboardPageContent />
}
