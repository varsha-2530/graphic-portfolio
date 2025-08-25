import React from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center" id="home">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,45,117,0.25),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(255,138,5,0.2),transparent_40%)]" />
      <div className="relative mx-auto max-w-6xl px-4 w-full">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          Hi, I’m <span className="gradient-text">Name</span><br/>
          Graphic Designer & UI/UX
        </motion.h1>
        <p className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl">
          I design bold brands, clean interfaces and visuals that convert. Let’s build something unforgettable.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="#work" className="px-6 py-3 rounded-2xl bg-brand hover:bg-brand-dark transition font-semibold">View Work</a>
          <a href="#contact" className="px-6 py-3 rounded-2xl border border-white/20 hover:border-white/40 transition">Contact</a>
        </div>
      </div>
    </section>
  )
}
