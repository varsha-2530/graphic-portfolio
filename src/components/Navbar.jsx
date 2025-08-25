import React from 'react'

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="#" className="text-xl font-bold gradient-text">Name.Design</a>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#work" className="opacity-80 hover:opacity-100">Work</a>
          <a href="#about" className="opacity-80 hover:opacity-100">About</a>
          <a href="#testimonials" className="opacity-80 hover:opacity-100">Testimonials</a>
          <a href="#contact" className="opacity-80 hover:opacity-100">Contact</a>
        </nav>
        <a href="#contact" className="px-4 py-2 rounded-2xl bg-brand hover:bg-brand-dark transition font-medium">
          Hire Me
        </a>
      </div>
    </header>
  )
}
