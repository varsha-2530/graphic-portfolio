import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState(null)

  const send = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Replace with your EmailJS IDs (serviceId, templateId, publicKey)
      // or swap with Formspree in HTML if preferred.
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      setStatus('sent')
      formRef.current.reset()
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-white/10">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Contact</h2>
        <p className="text-white/80 mb-8">Have a project in mind? Send a quick message.</p>
        <form ref={formRef} onSubmit={send} className="grid gap-4">
          <input name="name" required placeholder="Your Name" className="p-3 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-white/30" />
          <input name="email" type="email" required placeholder="Your Email" className="p-3 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-white/30" />
          <textarea name="message" rows="5" required placeholder="Tell me about your project…" className="p-3 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-white/30"></textarea>
          <button className="px-6 py-3 rounded-2xl bg-brand hover:bg-brand-dark transition font-semibold w-fit">Send Message</button>
          {status === 'sending' && <div className="text-white/70 text-sm">Sending…</div>}
          {status === 'sent' && <div className="text-green-400 text-sm">Thanks! I’ll reply soon.</div>}
          {status === 'error' && <div className="text-red-400 text-sm">Something went wrong. Try again.</div>}
        </form>
        <p className="text-white/50 text-sm mt-4">
          Tip: If you don’t want EmailJS, you can replace this with a simple Formspree <code>action</code> URL.
        </p>
      </div>
    </section>
  )
}
