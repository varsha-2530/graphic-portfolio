import React, { useState } from 'react'
import data from '../data/testimonials'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const next = () => setI((i+1) % data.length)
  const prev = () => setI((i-1+data.length) % data.length)
  const t = data[i]

  return (
    <section id="testimonials" className="py-20 md:py-28 border-t border-white/10">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">What Clients Say</h2>
        <div className="rounded-2xl p-8 bg-white/5 border border-white/10 shadow-soft">
          <p className="text-white/80 text-lg leading-relaxed">“{t.quote}”</p>
          <div className="mt-6 opacity-80">{t.name} • {t.role}</div>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button onClick={prev} className="px-3 py-1.5 rounded-full border border-white/20 hover:border-white/40">Prev</button>
            <button onClick={next} className="px-3 py-1.5 rounded-full border border-white/20 hover:border-white/40">Next</button>
          </div>
        </div>
      </div>
    </section>
  )
}
