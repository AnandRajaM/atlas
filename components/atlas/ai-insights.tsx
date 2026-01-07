"use client"

import { useState } from "react"
import { motion, AnimatePresence, LayoutGroup } from "framer-motion"
import { Sparkles, TrendingUp, AlertTriangle, ArrowUpDown, Filter } from "lucide-react"
import { GlassCard } from "./glass-card"

interface AccountData {
    id: string
    debtor: string
    amount: string
    amountValue: number
    age: number
    prediction: "easy-win" | "high-risk" | "medium"
    probability: number
    lastContact: string
}

const accounts: AccountData[] = [
    { id: "ACC-001", debtor: "Tata Motors", amount: "₹37.5L", amountValue: 3750000, age: 32, prediction: "easy-win", probability: 92, lastContact: "2 days ago" },
    { id: "ACC-002", debtor: "Infosys Ltd", amount: "₹1.07Cr", amountValue: 10700000, age: 67, prediction: "high-risk", probability: 23, lastContact: "14 days ago" },
    { id: "ACC-003", debtor: "Wipro Technologies", amount: "₹19.8L", amountValue: 1980000, age: 45, prediction: "easy-win", probability: 87, lastContact: "5 days ago" },
    { id: "ACC-004", debtor: "Reliance Industries", amount: "₹74.1L", amountValue: 7410000, age: 89, prediction: "high-risk", probability: 18, lastContact: "23 days ago" },
    { id: "ACC-005", debtor: "Tech Mahindra", amount: "₹55.7L", amountValue: 5570000, age: 28, prediction: "medium", probability: 65, lastContact: "1 day ago" },
    { id: "ACC-006", debtor: "HCL Technologies", amount: "₹28.9L", amountValue: 2890000, age: 15, prediction: "easy-win", probability: 95, lastContact: "3 days ago" },
    { id: "ACC-007", debtor: "Bharti Airtel", amount: "₹1.30Cr", amountValue: 13000000, age: 112, prediction: "high-risk", probability: 12, lastContact: "31 days ago" },
    { id: "ACC-008", debtor: "Larsen & Toubro", amount: "₹43.5L", amountValue: 4350000, age: 41, prediction: "medium", probability: 58, lastContact: "7 days ago" },
]

const predictionStyles = {
    "easy-win": { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-200", label: "Easy Win" },
    "medium": { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-200", label: "Medium" },
    "high-risk": { bg: "bg-red-50", text: "text-red-600", border: "border-red-200", label: "High Risk" },
}

type SortField = "probability" | "amount" | "age"
type FilterType = "all" | "easy-win" | "medium" | "high-risk"

export function AIInsights() {
    const [sortField, setSortField] = useState<SortField>("probability")
    const [sortAsc, setSortAsc] = useState(false)
    const [filter, setFilter] = useState<FilterType>("all")

    const handleSort = (field: SortField) => {
        if (sortField === field) {
            setSortAsc(!sortAsc)
        } else {
            setSortField(field)
            setSortAsc(false)
        }
    }

    const filteredAccounts = accounts
        .filter((acc) => filter === "all" || acc.prediction === filter)
        .sort((a, b) => {
            let comparison = 0
            switch (sortField) {
                case "probability":
                    comparison = a.probability - b.probability
                    break
                case "amount":
                    comparison = a.amountValue - b.amountValue
                    break
                case "age":
                    comparison = a.age - b.age
                    break
            }
            return sortAsc ? comparison : -comparison
        })

    return (
        <GlassCard glowColor="purple" delay={0.5}>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-purple-50">
                        <Sparkles className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-slate-800">AI Probability Engine</h3>
                        <p className="text-slate-500 text-sm">Smart prioritization based on recovery likelihood</p>
                    </div>
                </div>

                {/* Filter buttons */}
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-slate-400" />
                    {(["all", "easy-win", "medium", "high-risk"] as FilterType[]).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${filter === f
                                ? f === "all"
                                    ? "bg-slate-800 text-white"
                                    : `${predictionStyles[f as keyof typeof predictionStyles].bg} ${predictionStyles[f as keyof typeof predictionStyles].text}`
                                : "text-slate-500 hover:text-slate-700"
                                }`}
                        >
                            {f === "all" ? "All" : predictionStyles[f as keyof typeof predictionStyles].label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Table header */}
            <div className="grid grid-cols-6 gap-4 px-4 py-2 text-xs font-medium text-slate-500 uppercase tracking-wider">
                <span>Account</span>
                <span>Debtor</span>
                <button
                    onClick={() => handleSort("amount")}
                    className="flex items-center gap-1 hover:text-slate-700 transition-colors"
                >
                    Amount
                    <ArrowUpDown className="w-3 h-3" />
                </button>
                <button
                    onClick={() => handleSort("age")}
                    className="flex items-center gap-1 hover:text-slate-700 transition-colors"
                >
                    Age (days)
                    <ArrowUpDown className="w-3 h-3" />
                </button>
                <button
                    onClick={() => handleSort("probability")}
                    className="flex items-center gap-1 hover:text-slate-700 transition-colors"
                >
                    Prediction
                    <ArrowUpDown className="w-3 h-3" />
                </button>
                <span className="text-right">Probability</span>
            </div>

            {/* Account list with animations */}
            <LayoutGroup>
                <div className="space-y-2 mt-2 max-h-[400px] overflow-y-auto">
                    <AnimatePresence mode="popLayout">
                        {filteredAccounts.map((account, index) => (
                            <motion.div
                                key={account.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 500,
                                    damping: 30,
                                    delay: index * 0.05,
                                }}
                                className="grid grid-cols-6 gap-4 px-4 py-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer group"
                            >
                                <span className="text-slate-500 font-mono text-sm">{account.id}</span>
                                <span className="text-slate-800 font-medium truncate">{account.debtor}</span>
                                <span className="text-slate-800">{account.amount}</span>
                                <span className={`${account.age > 60 ? "text-red-600" : account.age > 30 ? "text-amber-600" : "text-slate-600"}`}>
                                    {account.age}
                                </span>
                                <div className="flex items-center gap-2">
                                    {account.prediction === "easy-win" ? (
                                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                                    ) : account.prediction === "high-risk" ? (
                                        <AlertTriangle className="w-4 h-4 text-red-500" />
                                    ) : (
                                        <div className="w-4 h-4" />
                                    )}
                                    <span
                                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${predictionStyles[account.prediction].bg} ${predictionStyles[account.prediction].text} ${predictionStyles[account.prediction].border} border`}
                                    >
                                        {predictionStyles[account.prediction].label}
                                    </span>
                                </div>
                                <div className="flex items-center justify-end gap-2">
                                    <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                        <motion.div
                                            className={`h-full ${account.probability >= 70
                                                ? "bg-emerald-500"
                                                : account.probability >= 40
                                                    ? "bg-amber-500"
                                                    : "bg-red-500"
                                                }`}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${account.probability}%` }}
                                            transition={{ duration: 0.5, delay: index * 0.05 + 0.2 }}
                                        />
                                    </div>
                                    <span className="text-slate-700 text-sm font-medium w-8 text-right">
                                        {account.probability}%
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </LayoutGroup>
        </GlassCard>
    )
}
