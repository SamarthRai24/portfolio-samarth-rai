import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiLocationMarker, HiMail, HiCode, HiLightBulb, HiChip } from 'react-icons/hi'

const highlights = [
  { icon: <HiCode className="text-xl" />, label: 'Full Stack Dev', color: 'text-accent-blue' },
  { icon: <HiChip className="text-xl" />, label: 'AI & ML', color: 'text-accent-purple' },
  { icon: <HiLightBulb className="text-xl" />, label: 'Problem Solver', color: 'text-accent-cyan' },
]

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-blue text-sm font-mono mb-2 block">// about me</span>
          <h2 className="section-heading">
            Get to <span className="gradient-text">Know Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-72 sm:w-72 sm:h-80 rounded-2xl overflow-hidden border border-primary-700/30 glass-card">
                <img
                  src="/profile.jpg"
                  alt="Samarth Rai"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Location badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 glass-card px-4 py-2 rounded-full flex items-center gap-2">
                <HiLocationMarker className="text-accent-blue" />
                <span className="text-xs text-slate-300 whitespace-nowrap">Indore, India</span>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3 space-y-5"
          >
            <p className="text-slate-300 leading-relaxed">
              I am <span className="text-white font-semibold">Samarth Rai</span>, a B.Tech student specializing in{' '}
              <span className="text-accent-blue">Artificial Intelligence and Machine Learning</span> at Acropolis Institute of Technology and Research, Indore.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I am passionate about building intelligent applications that combine the power of AI with modern web technologies. My interests span Artificial Intelligence, Full Stack Development, Generative AI, and Financial Technology.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I enjoy transforming ideas into practical solutions and continuously explore emerging technologies through projects, hackathons, and hands-on development. My goal is to create impactful AI-driven products that solve real-world problems.
            </p>

            {/* Highlights */}
            <div className="flex flex-wrap gap-3 pt-4">
              {highlights.map((item) => (
                <div key={item.label} className="glass-card px-4 py-3 rounded-xl flex items-center gap-3">
                  <span className={item.color}>{item.icon}</span>
                  <span className="text-sm text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Quick info */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="mailto:samarthrai2624@gmail.com"
                className="text-sm text-slate-400 hover:text-accent-blue transition-colors flex items-center gap-2"
              >
                <HiMail /> samarthrai2624@gmail.com
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
