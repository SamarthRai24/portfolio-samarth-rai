import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiDocument, HiPhotograph } from 'react-icons/hi'

const placeholderCerts = [
  { title: 'Certificate 1', issuer: 'Coming Soon', date: '2025' },
  { title: 'Certificate 2', issuer: 'Coming Soon', date: '2025' },
  { title: 'Certificate 3', issuer: 'Coming Soon', date: '2025' },
]

const Certifications = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section-padding relative">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-purple text-sm font-mono mb-2 block">// certifications</span>
          <h2 className="section-heading">
            My <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">Certificates will be added soon</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {placeholderCerts.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center group cursor-default"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl glass flex items-center justify-center mb-4 text-slate-600 group-hover:text-accent-blue transition-colors">
                <HiPhotograph className="text-2xl" />
              </div>
              <h3 className="text-sm font-semibold text-slate-400">{cert.title}</h3>
              <p className="text-xs text-slate-600 mt-1">{cert.issuer}</p>
              <div className="mt-4 px-3 py-1.5 rounded-full bg-dark-200 text-xs text-slate-500 inline-flex items-center gap-1.5">
                <HiDocument className="text-xs" />
                Placeholder
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
