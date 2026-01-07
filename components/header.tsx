"use client"

import { useRouter } from "next/navigation"
import { Menu, Share2 } from "lucide-react"
import { motion } from "framer-motion"

export function Header() {
  const router = useRouter()

  const handleMenuClick = () => {
    router.push("/login")
  }

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <motion.button
            onClick={handleMenuClick}
            className="relative text-slate-800 hover:text-slate-600 transition-colors group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Menu className="h-6 w-6" />
          </motion.button>
          <span className="text-slate-800 text-sm font-semibold tracking-wider">ATLAS</span>
        </div>

        <motion.button
          className="text-slate-600 hover:text-slate-800 transition-colors border border-slate-200 hover:border-slate-400 rounded-full p-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Share2 className="h-5 w-5" />
        </motion.button>
      </div>
    </header>
  )
}
