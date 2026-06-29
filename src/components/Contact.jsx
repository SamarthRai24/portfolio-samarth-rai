import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { HiMail, HiPhone, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const contactInfo = [
  { icon: <HiMail />, label: 'Email', value: 'samarthrai2624@gmail.com', href: 'mailto:samarthrai2624@gmail.com' },
  { icon: <HiPhone />, label: 'Phone', value: '+91 9300030607', href: 'tel:+919300030607' },
  { icon: <HiLocationMarker />, label: 'Location', value: 'Indore, Madhya Pradesh, India', href: null },
]

const socials = [
  { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/samarth-rai-/', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: <FaGithub />, href: 'https://github.com/SamarthRai24', label: 'GitHub', color: 'hover:text-white' },
  { icon: <FaInstagram />, href: 'https://www.instagram.com/_samarth_rai/', label: 'Instagram', color: 'hover:text-pink-400' },
  { icon: <FaXTwitter />, href: 'https://x.com/_samarth_rai', label: 'Twitter', color: 'hover:text-sky-400' },
]

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // EmailJS or similar integration can be added here
    setStatus('Message sent! I\'ll get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setStatus(''), 4000)
  }

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-cyan text-sm font-mono mb-2 block">// contact</span>
          <h2 className="section-heading">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">Feel free to reach out for collaborations, opportunities, or just a chat!</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map((item) => (
              <div key={item.label} className="glass-card rounded-xl p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-accent-blue text-xl">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-slate-500">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-white hover:text-accent-blue transition-colors">{item.value}</a>
                  ) : (
                    <p className="text-sm text-white">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="pt-4">
              <p className="text-sm text-slate-500 mb-3">Follow me</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`w-11 h-11 rounded-xl glass flex items-center justify-center text-slate-400 ${s.color} transition-all duration-300 hover:scale-110`}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-5">
              <div>
                <label className="text-xs text-slate-500 mb-1.5 block">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-dark-100 border border-white/5 text-white text-sm focus:outline-none focus:border-accent-blue/50 transition-colors placeholder-slate-600"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1.5 block">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-dark-100 border border-white/5 text-white text-sm focus:outline-none focus:border-accent-blue/50 transition-colors placeholder-slate-600"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-1.5 block">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-dark-100 border border-white/5 text-white text-sm focus:outline-none focus:border-accent-blue/50 transition-colors placeholder-slate-600 resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                <HiPaperAirplane className="rotate-90" /> Send Message
              </button>
              {status && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-emerald-400 text-center"
                >
                  {status}
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
