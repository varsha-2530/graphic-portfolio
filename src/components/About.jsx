import React from 'react'

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">About Me</h2>
        <p className="text-white/80 max-w-3xl">
          I’m a multidisciplinary designer specializing in brand identity, marketing creatives and product interfaces.
          I blend strategy with aesthetics to create designs that are both beautiful and effective.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {[
            {k:'Branding', v:'Logo, identity, guidelines'},
            {k:'UI/UX', v:'Web, mobile, design systems'},
            {k:'Marketing', v:'Posters, ads, social content'}
          ].map((item) => (
            <div key={item.k} className="rounded-2xl p-6 bg-white/5 border border-white/10 shadow-soft">
              <h3 className="font-semibold mb-1">{item.k}</h3>
              <p className="text-white/70 text-sm">{item.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
