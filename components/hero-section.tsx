"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { ChevronRight, ChevronLeft } from "lucide-react"
import Image from "next/image"
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "framer-motion"

const slides = [
  {
    id: 1,
    title: "DELIVERING TOMORROW",
    subtitle: "Global logistics spanning 150+ countries",
    image: "/truck.png",
  },
  {
    id: 2,
    title: "SPEED REDEFINED",
    subtitle: "Next-day delivery in 500+ cities",
    image: "/plane.png",
  },
  {
    id: 3,
    title: "FUTURE IS GREEN",
    subtitle: "100% electric fleet by 2030",
    image: "/green.png",
  },
]

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragX = useMotionValue(0)
  const dragStartX = useRef(0)

  // Auto-advance slides
  useEffect(() => {
    if (isDragging) return
    const interval = setInterval(() => {
      goToNextSlide()
    }, 5000)
    return () => clearInterval(interval)
  }, [isDragging, activeSlide])

  const goToNextSlide = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
      setIsTransitioning(false)
    }, 400)
  }, [isTransitioning])

  const goToPrevSlide = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
      setIsTransitioning(false)
    }, 400)
  }, [isTransitioning])

  const handleSlideClick = useCallback((index: number) => {
    if (index !== activeSlide && !isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setActiveSlide(index)
        setIsTransitioning(false)
      }, 400)
    }
  }, [activeSlide, isTransitioning])

  // Drag handling
  const handleDragStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true)
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    dragStartX.current = clientX
    dragX.set(0)
  }, [dragX])

  const handleDragMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const diff = clientX - dragStartX.current
    dragX.set(diff)
  }, [isDragging, dragX])

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return
    setIsDragging(false)
    const currentDrag = dragX.get()
    const threshold = 80

    if (currentDrag < -threshold) {
      goToNextSlide()
    } else if (currentDrag > threshold) {
      goToPrevSlide()
    }

    animate(dragX, 0, { duration: 0.3 })
  }, [isDragging, dragX, goToNextSlide, goToPrevSlide])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Slide Container with Drag */}
      <div
        ref={containerRef}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        {slides.map((slide, index) => (
          <motion.div
            key={slide.id}
            className="absolute inset-0"
            style={{
              x: useTransform(dragX, (x) => x + (index - activeSlide) * (containerRef.current?.offsetWidth || 0)),
              zIndex: index === activeSlide ? 1 : 0,
            }}
            animate={{
              x: (index - activeSlide) * 100 + "%",
            }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={slide.title}
              fill
              className="object-cover select-none pointer-events-none"
              priority={index === 0}
              draggable={false}
            />
          </motion.div>
        ))}

        {/* Reduced gradient overlay - less coverage on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" style={{ height: '40%', top: 'auto' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent z-10" style={{ height: '15%' }} />
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white hover:text-slate-800 hover:scale-105 transition-all duration-300 shadow-lg"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={goToNextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-white hover:text-slate-800 hover:scale-105 transition-all duration-300 shadow-lg"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-end h-full pb-24 px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="text-center"
          >
            <h1 className="text-white text-xl md:text-3xl lg:text-4xl font-light text-center tracking-[0.2em] mb-2">
              {slides[activeSlide].title}
            </h1>
            <p className="text-white text-xs md:text-sm tracking-[0.15em] font-light mb-10">
              {slides[activeSlide].subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Explore Button */}
        <motion.button
          onClick={goToNextSlide}
          className="flex items-center gap-3 text-white group mb-12"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="text-xs font-light tracking-[0.2em]">EXPLORE</span>
          <div className="border border-slate-300 rounded-full p-2 group-hover:bg-slate-100 group-hover:border-slate-400 transition-all duration-300">
            <ChevronRight className="h-4 w-4" />
          </div>
        </motion.button>

        {/* Pagination Dots */}
        <div className="flex items-center gap-4">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => handleSlideClick(index)}
              className={`rounded-full transition-all duration-300 ${index === activeSlide
                ? "w-8 h-2 bg-slate-800 rounded-full"
                : "w-2 h-2 bg-slate-400 hover:bg-slate-600"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Drag hint */}
        <p className="absolute bottom-6 text-slate-400 text-xs tracking-wider opacity-60">
          Drag or use arrows to navigate
        </p>
      </div>
    </section>
  )
}
