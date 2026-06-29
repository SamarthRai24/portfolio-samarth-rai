import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  SiPython, SiCplusplus, SiJavascript, SiHtml5, SiCss, SiReact, 
  SiGit, SiGithub, SiVercel
} from 'react-icons/si'
import { HiChip, HiSparkles, HiCog, HiCode, HiDesktopComputer } from 'react-icons/hi'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <HiCog className="text-xl" />,
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/20',
    skills: [
      { name: 'Python', icon: <SiPython />, level: 85 },
      { name: 'C++', icon: <SiCplusplus />, level: 70 },
      { name: 'JavaScript', icon: <SiJavascript />, level: 80 },
    ],
  },
  {
    title: 'Web Development',
    icon: <HiSparkles className="text-xl" />,
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'border-purple-500/20',
    skills: [
      { name: 'HTML', icon: <SiHtml5 />, level: 90 },
      { name: 'CSS', icon: <SiCss />, level: 85 },
      { name: 'React', icon: <SiReact />, level: 80 },
      { name: 'Streamlit', icon: <HiCode />, level: 75 },
    ],
  },
  {
    title: 'AI & ML',
    icon: <HiChip className="text-xl" />,
    color: 'from-cyan-500/20 to-emerald-500/20',
    borderColor: 'border-cyan-500/20',
    skills: [
      { name: 'Machine Learning', icon: <HiChip />, level: 75 },
      { name: 'Prompt Engineering', icon: <HiSparkles />, level: 80 },
      { name: 'Generative AI', icon: <HiSparkles />, level: 78 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: <HiCog className="text-xl" />,
    color: 'from-amber-500/20 to-orange-500/20',
    borderColor: 'border-amber-500/20',
    skills: [
      { name: 'Git', icon: <SiGit />, level: 80 },
      { name: 'GitHub', icon: <SiGithub />, level: 85 },
      { name: 'VS Code', icon: <HiDesktopComputer />, level: 90 },
      { name: 'Vercel', icon: <SiVercel />, level: 80 },
    ],
  },
]

const techStack = [
  { name: 'Python', icon: <SiPython /> },
  { name: 'React', icon: <SiReact /> },
  { name: 'JavaScript', icon: <SiJavascript /> },
  { name: 'Streamlit', icon: <HiCode /> },
  { name: 'Git', icon: <SiGit /> },
  { name: 'GitHub', icon: <SiGithub /> },
  { name: 'Vercel', icon: <SiVercel /> },
]

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="section-padding relative">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-cyan text-sm font-mono mb-2 block">// skills</span>
          <h2 className="section-heading">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">Technologies and tools I use to bring ideas to life</p>
        </motion.div>

        {/* Skill categories */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className={`glass-card rounded-2xl p-6 border ${cat.borderColor}`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white`}>
                  {cat.icon}
                </div>
                <h3 className="font-display font-semibold text-white">{cat.title}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <span className="text-accent-blue">{skill.icon}</span>
                        {skill.name}
                      </div>
                      <span className="text-xs text-slate-500">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-dark-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: catIdx * 0.1 + 0.5 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary-600 to-accent-cyan"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {techStack.map((tech) => (
            <div
              key={tech.name}
              className="glass px-5 py-3 rounded-xl flex items-center gap-2.5 text-sm text-slate-400 hover:text-accent-blue hover:border-accent-blue/30 transition-all duration-300 cursor-default"
            >
              <span className="text-lg">{tech.icon}</span>
              {tech.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
