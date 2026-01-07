"use client"

import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { LoginPortal } from "./login-portal"
import { Dashboard } from "./dashboard"

function OnyxCommandCenterContent() {
    const { isAuthenticated } = useAuth()
    const [showLogin, setShowLogin] = useState(false)
    const [showDashboard, setShowDashboard] = useState(false)

    const handleMenuClick = () => {
        if (isAuthenticated) {
            setShowDashboard(true)
        } else {
            setShowLogin(true)
        }
    }

    const handleLoginSuccess = () => {
        setShowLogin(false)
        setShowDashboard(true)
    }

    const handleExitDashboard = () => {
        setShowDashboard(false)
    }

    return {
        showLogin,
        showDashboard,
        isAuthenticated,
        handleMenuClick,
        handleLoginSuccess,
        handleExitDashboard,
        setShowLogin,
    }
}

interface OnyxProviderProps {
    children: (props: ReturnType<typeof OnyxCommandCenterContent>) => React.ReactNode
}

export function OnyxProvider({ children }: OnyxProviderProps) {
    return (
        <AuthProvider>
            <OnyxProviderInner>{children}</OnyxProviderInner>
        </AuthProvider>
    )
}

function OnyxProviderInner({ children }: OnyxProviderProps) {
    const onyxState = OnyxCommandCenterContent()

    return (
        <>
            {children(onyxState)}

            {/* Login Portal Overlay */}
            <LoginPortal
                isOpen={onyxState.showLogin}
                onClose={() => onyxState.setShowLogin(false)}
                onLoginSuccess={onyxState.handleLoginSuccess}
            />

            {/* Dashboard Overlay */}
            <AnimatePresence>
                {onyxState.showDashboard && (
                    <div className="fixed inset-0 z-[90]">
                        <Dashboard onExit={onyxState.handleExitDashboard} />
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}
