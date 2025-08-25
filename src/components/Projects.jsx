import React, { useMemo, useState } from 'react'
import data from '../data/projects'

const tabs = ['All', 'Logo', 'UI/UX', 'Poster', 'Branding']

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered = useMemo(() => {
    if (active === 'All') return data
    return data.filter(p => p.category === active)
  }, [active])

  return (
    <section id="work" className="py-20 md:py-28 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Selected Work</h2>
          <div className="flex flex-wrap gap-2">
            {tabs.map(t => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`px-3 py-1.5 rounded-full text-sm border transition ${
                  active === t ? 'bg-brand border-brand text-black' : 'border-white/20 hover:border-white/40'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p => (
            <a key={p.id} href={p.link || '#'} target={p.link ? '_blank' : '_self'} className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-soft">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="text-xs opacity-60">{p.category}</div>
                <div className="font-semibold">{p.title}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
