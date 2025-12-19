"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion"

// Sample clothing items
const clothingItems = [
  { id: 1, name: "Velocity Hoodie", category: "Outerwear", image: "/modern-black-oversized-hoodie-streetwear-fashion.jpg" },
  { id: 2, name: "Neon Strike Jacket", category: "Outerwear", image: "/futuristic-bomber-jacket-with-neon-accents-streetw.jpg" },
  { id: 3, name: "Chrome T-Shirt", category: "Basics", image: "/minimalist-white-premium-cotton-t-shirt-fashion.jpg" },
  { id: 4, name: "Cyber Pants", category: "Bottoms", image: "/techwear-cargo-pants-black-futuristic-streetwear.jpg" },
  { id: 5, name: "Pulse Sweater", category: "Knitwear", image: "/luxury-knit-sweater-contemporary-fashion.jpg" },
  { id: 6, name: "Electric Windbreaker", category: "Outerwear", image: "/colorful-windbreaker-jacket-modern-streetwear-fash.jpg" },
]

// 3D Tilt Card
function TiltCard({ children, index }: { children: React.ReactNode; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), {
    stiffness: 300,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), {
    stiffness: 300,
    damping: 20,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width)
    mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0)
        mouseY.set(0)
      }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="relative"
    >
      {children}
    </motion.div>
  )
}

export default function FashionLandingPage() {
  const { scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.85])

  // Mouse motion
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 })
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 })

  // TRUE 3D tilt for NOVA
  const rotateX = useTransform(smoothY, [-20, 20], [10, -10])
  const rotateY = useTransform(smoothX, [-20, 20], [-10, 10])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 768) return
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 40)
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 40)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">

        {/* Gradient background */}
        <motion.div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(circle at 20% 50%, rgba(138,43,226,.4) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,20,147,.4) 0%, transparent 50%), radial-gradient(circle at 50% 80%, rgba(0,191,255,.3) 0%, transparent 50%)",
            x: smoothX,
            y: smoothY,
          }}
        />

        {/* Hero content */}
        <motion.div
          className="relative z-10 text-center px-4"
          style={{
            opacity: heroOpacity,
            scale: heroScale,
          }}
        >
          {/* NOVA TEXT – 3D CURSOR FOLLOW */}
          <motion.h1
            className="text-7xl md:text-9xl font-bold mb-6 tracking-tight drop-shadow-[0_0_60px_rgba(236,72,153,0.35)]"
            style={{
              background: "linear-gradient(135deg,#667eea,#764ba2,#f093fb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              rotateX,
              rotateY,
              perspective: 1000,
              transformStyle: "preserve-3d",
              translateZ: 90,
            }}
          >
            JAIVIK CLOTHING
          </motion.h1>

          <p className="text-2xl md:text-3xl mb-6 text-gray-300 font-light">
            A New Era of Style
          </p>

          <span className="inline-block px-8 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-pink-400 to-rose-500 shadow-[0_0_40px_rgba(240,147,251,.5)]">
            Coming Soon
          </span>

          <div className="mt-12 text-sm text-gray-400 uppercase tracking-widest">
            Scroll to Explore
          </div>
        </motion.div>
      </section>

      {/* GALLERY */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clothingItems.map((item, index) => (
            <TiltCard key={item.id} index={index}>
              <div
                className="relative aspect-square rounded-2xl overflow-hidden"
                style={{ transform: "translateZ(50px)" }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div
                  className="
    absolute inset-0
    bg-black/30
    transition-all duration-300 ease-out
    flex flex-col justify-end p-6
  "
                >
                  <p className="text-sm uppercase tracking-wider text-gray-300">
                    {item.category}
                  </p>
                  <h3 className="text-2xl font-bold">{item.name}</h3>
                </div>


              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex justify-center text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()}{" "}
            <a
              href="https://anantamproduction.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              Anantamproduction
            </a>
            . All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}
