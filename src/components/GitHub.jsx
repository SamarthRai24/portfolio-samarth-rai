import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub } from 'react-icons/fa'
import { HiExternalLink, HiCode } from 'react-icons/hi'

const repos = [
  { name: 'finance-buddy-ai', desc: 'AI-powered personal finance assistant for students', lang: 'JavaScript', stars: '⭐' },
  { name: 'codespire', desc: 'All-in-one AI student helper (AITR Helper)', lang: 'Python', stars: '⭐' },
  { name: 'Hack_Day', desc: 'VerifyAI – AI content verification dashboard', lang: 'Python', stars: '⭐' },
  { name: 'Apnahub', desc: 'AI-powered local business discovery platform', lang: 'JavaScript', stars: '⭐' },
]

const GitHub = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Fake contribution grid
  const weeks = 20
  const days = 7
  const contributions = Array.from({ length: weeks * days }, () => Math.random())

  return (
    <section className="section-padding relative">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-blue text-sm font-mono mb-2 block">// open source</span>
          <h2 className="section-heading">
            <span className="gradient-text">GitHub</span> Activity
          </h2>
        </motion.div>

        {/* Profile link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-10"
        >
          <a
            href="https://github.com/SamarthRai24"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-xl hover:border-accent-blue/30 transition-all"
          >
            <FaGithub className="text-2xl text-white" />
            <span className="text-white font-semibold">@SamarthRai24</span>
            <HiExternalLink className="text-slate-400" />
          </a>
        </motion.div>

        {/* Contribution graph */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card rounded-2xl p-6 mb-10 overflow-x-auto"
        >
          <p className="text-xs text-slate-500 mb-3 font-mono">Contributions</p>
          <div className="flex gap-1 min-w-fit">
            {Array.from({ length: weeks }).map((_, w) => (
              <div key={w} className="flex flex-col gap-1">
                {Array.from({ length: days }).map((_, d) => {
                  const val = contributions[w * days + d]
                  let bg = 'bg-dark-200'
                  if (val > 0.8) bg = 'bg-emerald-400'
                  else if (val > 0.6) bg = 'bg-emerald-500/70'
                  else if (val > 0.4) bg = 'bg-emerald-600/50'
                  else if (val > 0.25) bg = 'bg-emerald-700/30'
                  return <div key={d} className={`w-3 h-3 rounded-sm ${bg}`} />
                })}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Repo highlights */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {repos.map((repo, idx) => (
            <motion.a
              key={repo.name}
              href={`https://github.com/SamarthRai24/${repo.name}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.1 + 0.4 }}
              className="glass-card rounded-xl p-4 group"
            >
              <div className="flex items-center gap-2 mb-2">
                <HiCode className="text-accent-blue" />
                <span className="text-sm font-semibold text-white group-hover:text-accent-blue transition-colors">{repo.name}</span>
              </div>
              <p className="text-xs text-slate-400 mb-3">{repo.desc}</p>
              <div className="flex items-center gap-3">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary-700/20 text-accent-cyan">{repo.lang}</span>
                <span className="text-xs">{repo.stars}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GitHub
