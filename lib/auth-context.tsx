"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type UserRole = "manager" | "agency"

export interface User {
    id: string
    name: string
    email: string
    role: UserRole
    agency?: string
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (email: string, password: string) => Promise<boolean>
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo users for testing
const DEMO_USERS: Record<string, { password: string; user: User }> = {
    "manager@fedex.com": {
        password: "manager123",
        user: {
            id: "1",
            name: "Priya Sharma",
            email: "manager@fedex.com",
            role: "manager",
        },
    },
    "agency@collections.com": {
        password: "agency123",
        user: {
            id: "2",
            name: "Rahul Verma",
            email: "agency@collections.com",
            role: "agency",
            agency: "Bharat Collections",
        },
    },
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    const login = useCallback(async (email: string, password: string): Promise<boolean> => {
        setIsLoading(true)

        // Simulate API call delay
        await new Promise((resolve) => setTimeout(resolve, 1500))

        const userEntry = DEMO_USERS[email.toLowerCase()]

        if (userEntry && userEntry.password === password) {
            setUser(userEntry.user)
            setIsLoading(false)
            return true
        }

        setIsLoading(false)
        return false
    }, [])

    const logout = useCallback(() => {
        setUser(null)
    }, [])

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isLoading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
