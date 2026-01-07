"use client"

import { useEffect, useRef, useState } from "react"

export function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (footerRef.current) {
      observer.observe(footerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <footer ref={footerRef} className="relative h-screen flex items-center justify-center bg-slate-50 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />

      {/* Large ATLAS text */}
      <div
        className={`relative z-10 transition-all duration-[1500ms] ease-out ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
      >
        <h2 className="text-slate-200 text-[15vw] md:text-[18vw] font-extralight tracking-[0.15em] leading-none select-none">
          ATLAS
        </h2>
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-12 left-0 right-0 flex justify-center">
        <p
          className={`text-slate-400 text-xs tracking-[0.3em] transition-all duration-1000 delay-500 ${isVisible ? "opacity-100" : "opacity-0"
            }`}
        >
          DELIVERING THE FUTURE
        </p>
      </div>
    </footer>
  )
}
