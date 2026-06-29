import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiAcademicCap } from 'react-icons/hi'

const educationData = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    specialization: 'Artificial Intelligence & Machine Learning',
    institution: 'Acropolis Institute of Technology and Research',
    period: '2024 – 2028',
    grade: 'CGPA: 7.0',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    degree: '12th Standard',
    specialization: '',
    institution: 'Boonsun Higher Secondary School',
    period: 'MP Board',
    grade: '74%',
    color: 'from-purple-500 to-pink-500',
  },
  {
    degree: '10th Standard',
    specialization: '',
    institution: 'Shree Bal Vinay Mandir',
    period: 'CBSE',
    grade: '73%',
    color: 'from-cyan-500 to-emerald-500',
  },
]

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" className="section-padding relative">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-blue text-sm font-mono mb-2 block">// education</span>
          <h2 className="section-heading">
            My <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-6">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-card rounded-2xl p-6 relative overflow-hidden"
            >
              {/* Accent bar */}
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${edu.color}`} />
              
              <div className="flex items-start gap-4 pl-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${edu.color} bg-opacity-20 flex items-center justify-center`}>
                  <HiAcademicCap className="text-xl text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-display font-bold text-white">{edu.degree}</h3>
                  {edu.specialization && (
                    <p className="text-accent-cyan text-sm font-medium">{edu.specialization}</p>
                  )}
                  <p className="text-slate-400 text-sm mt-1">{edu.institution}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-xs text-slate-500">{edu.period}</span>
                    <span className="px-2.5 py-0.5 text-xs rounded-full bg-primary-700/20 text-accent-blue font-medium">
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
