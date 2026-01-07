"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { GlassCard } from "./glass-card"
import { Globe, X } from "lucide-react"

interface HotspotData {
    id: string
    city: string
    country: string
    lat: number
    lng: number
    overdueAmount: string
    accounts: number
    intensity: "low" | "medium" | "high" | "critical"
}

// Mercator projection function
function projectToMercator(lat: number, lng: number, width: number, height: number) {
    const x = ((lng + 180) / 360) * width
    const latRad = (lat * Math.PI) / 180
    const mercN = Math.log(Math.tan(Math.PI / 4 + latRad / 2))
    const y = height / 2 - (mercN * height) / (2 * Math.PI)
    return { x, y }
}

const hotspots: HotspotData[] = [
    { id: "nyc", city: "New York", country: "USA", lat: 40.7128, lng: -74.006, overdueAmount: "₹10Cr", accounts: 342, intensity: "critical" },
    { id: "la", city: "Los Angeles", country: "USA", lat: 34.0522, lng: -118.2437, overdueAmount: "₹7.4Cr", accounts: 189, intensity: "high" },
    { id: "london", city: "London", country: "UK", lat: 51.5074, lng: -0.1278, overdueAmount: "₹6Cr", accounts: 156, intensity: "high" },
    { id: "paris", city: "Paris", country: "France", lat: 48.8566, lng: 2.3522, overdueAmount: "₹2.8Cr", accounts: 78, intensity: "medium" },
    { id: "tokyo", city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, overdueAmount: "₹12.5Cr", accounts: 412, intensity: "critical" },
    { id: "sydney", city: "Sydney", country: "Australia", lat: -33.8688, lng: 151.2093, overdueAmount: "₹2.3Cr", accounts: 64, intensity: "low" },
    { id: "dubai", city: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, overdueAmount: "₹4.6Cr", accounts: 98, intensity: "medium" },
    { id: "singapore", city: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198, overdueAmount: "₹3.5Cr", accounts: 87, intensity: "medium" },
    { id: "mumbai", city: "Mumbai", country: "India", lat: 19.076, lng: 72.8777, overdueAmount: "₹5.6Cr", accounts: 134, intensity: "high" },
    { id: "toronto", city: "Toronto", country: "Canada", lat: 43.6532, lng: -79.3832, overdueAmount: "₹2.6Cr", accounts: 72, intensity: "low" },
    { id: "frankfurt", city: "Frankfurt", country: "Germany", lat: 50.1109, lng: 8.6821, overdueAmount: "₹4.3Cr", accounts: 95, intensity: "medium" },
    { id: "hongkong", city: "Hong Kong", country: "China", lat: 22.3193, lng: 114.1694, overdueAmount: "₹8.1Cr", accounts: 267, intensity: "high" },
]

const intensityColors = {
    low: { bg: "#10B981", ring: "rgba(16, 185, 129, 0.3)", text: "text-emerald-600" },
    medium: { bg: "#F59E0B", ring: "rgba(245, 158, 11, 0.3)", text: "text-amber-600" },
    high: { bg: "#F97316", ring: "rgba(249, 115, 22, 0.3)", text: "text-orange-600" },
    critical: { bg: "#EF4444", ring: "rgba(239, 68, 68, 0.3)", text: "text-red-600" },
}

export function WorldMap() {
    const [selectedHotspot, setSelectedHotspot] = useState<HotspotData | null>(null)
    const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null)

    const mapWidth = 800
    const mapHeight = 450

    return (
        <GlassCard glowColor="cyan" delay={0.4} className="col-span-full lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-cyan-50 border border-cyan-200">
                        <Globe className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-slate-800">Global Debt Pulse</h3>
                        <p className="text-slate-500 text-sm">Real-time overdue account density</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-xs">
                    {(["low", "medium", "high", "critical"] as const).map((intensity) => (
                        <div key={intensity} className="flex items-center gap-2">
                            <div
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ backgroundColor: intensityColors[intensity].bg }}
                            />
                            <span className="text-slate-500 capitalize">{intensity}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative rounded-xl overflow-hidden bg-slate-100" style={{ aspectRatio: "16/9" }}>
                {/* Gradient overlay at edges */}
                <div className="absolute inset-0 pointer-events-none z-10">
                    <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-100 to-transparent" />
                    <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-100 to-transparent" />
                    <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-slate-100 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-slate-100 to-transparent" />
                </div>

                {/* SVG World Map */}
                <svg
                    viewBox={`0 0 ${mapWidth} ${mapHeight}`}
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid slice"
                >
                    <defs>
                        {/* Glow filter for hotspots */}
                        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>

                        {/* Gradient for land */}
                        <linearGradient id="landGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#cbd5e1" stopOpacity="1" />
                        </linearGradient>
                    </defs>

                    {/* Grid lines */}
                    <g opacity="0.2">
                        {/* Longitude lines */}
                        {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lng) => {
                            const points = []
                            for (let lat = -60; lat <= 70; lat += 5) {
                                const { x, y } = projectToMercator(lat, lng, mapWidth, mapHeight)
                                points.push(`${x},${y}`)
                            }
                            return (
                                <polyline
                                    key={`lng-${lng}`}
                                    points={points.join(" ")}
                                    fill="none"
                                    stroke="#94a3b8"
                                    strokeWidth="0.5"
                                    strokeDasharray="4,4"
                                />
                            )
                        })}
                        {/* Latitude lines */}
                        {[-45, -30, -15, 0, 15, 30, 45, 60].map((lat) => {
                            const points = []
                            for (let lng = -180; lng <= 180; lng += 10) {
                                const { x, y } = projectToMercator(lat, lng, mapWidth, mapHeight)
                                points.push(`${x},${y}`)
                            }
                            return (
                                <polyline
                                    key={`lat-${lat}`}
                                    points={points.join(" ")}
                                    fill="none"
                                    stroke="#94a3b8"
                                    strokeWidth="0.5"
                                    strokeDasharray="4,4"
                                />
                            )
                        })}
                    </g>

                    {/* Simplified World Land Masses */}
                    <g fill="url(#landGradient)" stroke="#94a3b8" strokeWidth="0.5">
                        {/* North America */}
                        <path d="M50,80 L80,60 L120,55 L160,70 L180,100 L200,90 L220,95 L230,120 L210,150 L180,170 L150,180 L130,200 L100,190 L90,170 L70,180 L50,160 L40,130 L30,100 Z" />
                        {/* Central America */}
                        <path d="M130,200 L150,210 L160,230 L155,250 L140,245 L130,225 L125,210 Z" />
                        {/* South America */}
                        <path d="M155,250 L180,260 L200,280 L210,320 L200,370 L180,400 L160,410 L150,380 L140,340 L145,300 L150,270 Z" />
                        {/* Greenland */}
                        <path d="M260,40 L290,35 L320,45 L330,70 L310,90 L280,85 L260,65 Z" />
                        {/* Europe */}
                        <path d="M380,75 L420,65 L450,70 L470,80 L480,100 L475,120 L450,130 L430,125 L410,135 L395,125 L380,130 L370,115 L375,95 Z" />
                        {/* UK & Ireland */}
                        <path d="M360,85 L375,80 L380,95 L370,105 L360,100 Z" />
                        <path d="M350,90 L360,88 L358,100 L350,98 Z" />
                        {/* Africa */}
                        <path d="M380,170 L420,160 L470,175 L510,200 L530,250 L520,320 L490,370 L450,390 L410,370 L390,320 L380,270 L370,220 L375,190 Z" />
                        {/* Middle East */}
                        <path d="M475,130 L520,125 L550,145 L560,170 L540,190 L510,185 L490,170 L475,150 Z" />
                        {/* Russia / Northern Asia */}
                        <path d="M480,50 L550,40 L620,35 L700,45 L750,60 L780,50 L790,70 L770,90 L740,100 L700,95 L650,100 L600,95 L550,105 L510,100 L485,85 L480,65 Z" />
                        {/* India */}
                        <path d="M560,170 L590,165 L610,190 L600,240 L570,270 L550,250 L555,210 Z" />
                        {/* Southeast Asia */}
                        <path d="M620,200 L660,195 L680,220 L690,260 L670,280 L640,270 L620,240 Z" />
                        {/* China / East Asia */}
                        <path d="M610,100 L680,95 L730,110 L750,140 L740,170 L700,185 L660,175 L620,160 L600,130 Z" />
                        {/* Japan */}
                        <path d="M760,110 L775,105 L780,130 L770,150 L755,145 L755,125 Z" />
                        {/* Australia */}
                        <path d="M680,320 L740,310 L780,330 L790,370 L770,410 L720,420 L680,400 L665,360 Z" />
                        {/* New Zealand */}
                        <path d="M800,400 L810,395 L815,420 L805,430 Z" />
                        {/* Indonesia */}
                        <path d="M640,280 L680,275 L720,285 L700,300 L660,295 Z" />
                    </g>

                    {/* Connection lines between hotspots */}
                    <g stroke="rgba(6, 182, 212, 0.25)" strokeWidth="1" fill="none">
                        {hotspots.slice(0, 6).map((hotspot, i) => {
                            if (i === hotspots.length - 1) return null
                            const start = projectToMercator(hotspot.lat, hotspot.lng, mapWidth, mapHeight)
                            const end = projectToMercator(hotspots[i + 1].lat, hotspots[i + 1].lng, mapWidth, mapHeight)
                            const midX = (start.x + end.x) / 2
                            const midY = Math.min(start.y, end.y) - 30
                            return (
                                <path
                                    key={`line-${i}`}
                                    d={`M${start.x},${start.y} Q${midX},${midY} ${end.x},${end.y}`}
                                    strokeDasharray="4,4"
                                />
                            )
                        })}
                    </g>

                    {/* Hotspot markers */}
                    {hotspots.map((hotspot) => {
                        const { x, y } = projectToMercator(hotspot.lat, hotspot.lng, mapWidth, mapHeight)
                        const color = intensityColors[hotspot.intensity]
                        const isHovered = hoveredHotspot === hotspot.id
                        const isSelected = selectedHotspot?.id === hotspot.id

                        return (
                            <g key={hotspot.id}>
                                {/* Outer pulse rings */}
                                <circle cx={x} cy={y} r="20" fill={color.ring} opacity="0.3">
                                    <animate
                                        attributeName="r"
                                        values="8;25;8"
                                        dur="2s"
                                        repeatCount="indefinite"
                                    />
                                    <animate
                                        attributeName="opacity"
                                        values="0.4;0;0.4"
                                        dur="2s"
                                        repeatCount="indefinite"
                                    />
                                </circle>
                                <circle cx={x} cy={y} r="15" fill={color.ring} opacity="0.2">
                                    <animate
                                        attributeName="r"
                                        values="6;20;6"
                                        dur="2s"
                                        begin="0.5s"
                                        repeatCount="indefinite"
                                    />
                                    <animate
                                        attributeName="opacity"
                                        values="0.3;0;0.3"
                                        dur="2s"
                                        begin="0.5s"
                                        repeatCount="indefinite"
                                    />
                                </circle>

                                {/* Main dot */}
                                <circle
                                    cx={x}
                                    cy={y}
                                    r={isHovered || isSelected ? 8 : 6}
                                    fill={color.bg}
                                    filter="url(#glow)"
                                    style={{ cursor: "pointer", transition: "r 0.2s" }}
                                    onMouseEnter={() => setHoveredHotspot(hotspot.id)}
                                    onMouseLeave={() => setHoveredHotspot(null)}
                                    onClick={() => setSelectedHotspot(hotspot)}
                                />

                                {/* City label on hover */}
                                {isHovered && (
                                    <g>
                                        <rect
                                            x={x - 50}
                                            y={y - 45}
                                            width="100"
                                            height="28"
                                            rx="6"
                                            fill="rgba(255, 255, 255, 0.95)"
                                            stroke={color.bg}
                                            strokeWidth="1"
                                        />
                                        <text
                                            x={x}
                                            y={y - 28}
                                            textAnchor="middle"
                                            fill="#1e293b"
                                            fontSize="11"
                                            fontWeight="600"
                                        >
                                            {hotspot.city}
                                        </text>
                                        <text
                                            x={x}
                                            y={y - 16}
                                            textAnchor="middle"
                                            fill={color.bg}
                                            fontSize="10"
                                            fontWeight="500"
                                        >
                                            {hotspot.overdueAmount}
                                        </text>
                                    </g>
                                )}
                            </g>
                        )
                    })}
                </svg>

                {/* Selected hotspot detail panel */}
                <AnimatePresence>
                    {selectedHotspot && (
                        <motion.div
                            className="absolute right-4 top-4 w-64 z-20"
                            initial={{ opacity: 0, x: 20, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 20, scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        >
                            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-lg">
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h4 className="text-slate-800 font-bold text-lg">{selectedHotspot.city}</h4>
                                        <p className="text-slate-500 text-sm">{selectedHotspot.country}</p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedHotspot(null)}
                                        className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50">
                                        <span className="text-slate-500 text-sm">Total Overdue</span>
                                        <span className={`font-bold text-lg ${intensityColors[selectedHotspot.intensity].text}`}>
                                            {selectedHotspot.overdueAmount}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50">
                                        <span className="text-slate-500 text-sm">Active Accounts</span>
                                        <span className="text-slate-800 font-semibold">{selectedHotspot.accounts}</span>
                                    </div>
                                    <div className="flex justify-between items-center p-3 rounded-lg bg-slate-50">
                                        <span className="text-slate-500 text-sm">Risk Level</span>
                                        <span
                                            className="px-2 py-1 rounded-md text-xs font-semibold capitalize"
                                            style={{
                                                backgroundColor: `${intensityColors[selectedHotspot.intensity].bg}20`,
                                                color: intensityColors[selectedHotspot.intensity].bg,
                                            }}
                                        >
                                            {selectedHotspot.intensity}
                                        </span>
                                    </div>
                                </div>
                                <button className="w-full mt-4 py-2.5 bg-cyan-50 hover:bg-cyan-100 text-cyan-700 rounded-lg text-sm font-medium transition-colors border border-cyan-200">
                                    View Full Report
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </GlassCard>
    )
}
