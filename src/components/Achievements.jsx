import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiStar, HiLightningBolt, HiCode, HiTrendingUp, HiCollection } from 'react-icons/hi'

const achievements = [
  { icon: <HiLightningBolt />, text: 'Participated in 6+ hackathons and innovation challenges', color: 'text-yellow-400' },
  { icon: <HiCode />, text: 'Developed AI-powered applications during college hackathons', color: 'text-accent-blue' },
  { icon: <HiStar />, text: 'Participated in Hack Day, CodersFest, Google Developer events, and technical competitions', color: 'text-accent-purple' },
  { icon: <HiCollection />, text: 'Built and deployed multiple real-world AI and web applications', color: 'text-accent-cyan' },
  { icon: <HiTrendingUp />, text: 'Continuously improving technical skills through project-based learning', color: 'text-emerald-400' },
]

const Achievements = () => {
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
          <span className="text-yellow-400 text-sm font-mono mb-2 block">// achievements</span>
          <h2 className="section-heading">
            Key <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto grid gap-4">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card rounded-xl p-5 flex items-start gap-4 group"
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-xl glass flex items-center justify-center ${item.color} text-lg group-hover:scale-110 transition-transform`}>
                {item.icon}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed pt-2">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
