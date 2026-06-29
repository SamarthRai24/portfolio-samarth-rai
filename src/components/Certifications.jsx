import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { HiX } from 'react-icons/hi'

const certs = [
  {
    title: 'Python Programming',
    issuer: 'NSDC – Skill India Digital Hub',
    date: 'Apr 2024',
    image: '/certificates/python-skillindia.png',
  },
  {
    title: 'Python Developer Internship',
    issuer: 'UnizzTech',
    date: 'Nov 2025',
    image: '/certificates/unizztech-internship.png',
  },
]

const Certifications = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [lightbox, setLightbox] = useState(null)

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
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              onClick={() => setLightbox(cert.image)}
              className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
            >
              <div className="relative h-48 sm:h-52 overflow-hidden bg-dark-100">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-sm font-semibold text-white">{cert.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{cert.issuer}</p>
                <span className="inline-block mt-2 px-2.5 py-0.5 text-[10px] rounded-full bg-primary-700/20 text-accent-blue">
                  {cert.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white text-2xl hover:text-accent-blue transition-colors"
          >
            <HiX />
          </button>
          <img
            src={lightbox}
            alt="Certificate"
            className="max-w-full max-h-[85vh] rounded-xl shadow-2xl"
          />
        </motion.div>
      )}
    </section>
  )
}

export default Certifications
