import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiAcademicCap, HiCode, HiLightBulb, HiGlobe, HiChip } from 'react-icons/hi'

const timelineData = [
  { year: '2024', title: 'Started B.Tech AIML', icon: <HiAcademicCap />, color: 'bg-blue-500' },
  { year: '2025', title: 'Participated in multiple hackathons', icon: <HiCode />, color: 'bg-purple-500' },
  { year: '2025', title: 'Built AI-powered student tools', icon: <HiLightBulb />, color: 'bg-cyan-500' },
  { year: '2026', title: 'Developed Finance Buddy AI', icon: <HiChip />, color: 'bg-emerald-500' },
  { year: '2026', title: 'Built multiple deployed web apps', icon: <HiGlobe />, color: 'bg-amber-500' },
]

const Timeline = () => {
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
          <span className="text-accent-cyan text-sm font-mono mb-2 block">// journey</span>
          <h2 className="section-heading">
            My <span className="gradient-text">Timeline</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-700 via-accent-blue/30 to-transparent" />

          {timelineData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className={`relative flex items-center gap-6 mb-8 ${
                idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <div className={`w-10 h-10 rounded-full ${item.color} bg-opacity-20 flex items-center justify-center border-2 border-dark`}>
                  <span className="text-white text-sm">{item.icon}</span>
                </div>
              </div>

              {/* Card */}
              <div className={`ml-16 md:ml-0 md:w-5/12 ${idx % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="glass-card rounded-xl p-4">
                  <span className="text-xs text-accent-blue font-mono">{item.year}</span>
                  <h3 className="text-sm font-semibold text-white mt-1">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Timeline
