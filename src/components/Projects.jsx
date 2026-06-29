import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { HiStar } from 'react-icons/hi'

const projects = [
  {
    title: 'Finance Buddy AI',
    description: 'An educational AI-powered personal finance assistant for college students. Provides personalized budgeting advice, risk assessments, and financial literacy chat capabilities.',
    image: '/projects/finance-buddy.png',
    tech: ['React 19', 'Vite', 'TailwindCSS', 'Framer Motion', 'Node.js', 'Express', 'Google Gemini API'],
    github: 'https://github.com/SamarthRai24/finance-buddy-ai',
    live: 'https://finance-buddy-ai.vercel.app/',
    featured: true,
  },
  {
    title: 'AITR Helper',
    description: 'A Streamlit-based all-in-one student helper using Google Gemini API for AI study notes generation, study planning, and a specialized college chatbot.',
    image: '/projects/aitr-helper.png',
    tech: ['Streamlit', 'Python', 'Google Gemini API', 'NLP'],
    github: 'https://github.com/SamarthRai24/codespire',
    live: 'https://aitr-ai.streamlit.app/',
    featured: false,
  },
  {
    title: 'VerifyAI – Truth Lens',
    description: 'AI content verification dashboard for Hackathon 2025. Analyzes AI-generated content with fact checking, bias analysis, reliability scoring, and source verification.',
    image: '/projects/verifyai.png',
    tech: ['Streamlit', 'Python', 'Gemini AI', 'NLP', 'Fact-Checking'],
    github: 'https://github.com/SamarthRai24/Hack_Day',
    live: 'https://chatbot-day.streamlit.app/',
    featured: false,
  },
  {
    title: 'ApnaHub',
    description: 'A platform connecting local businesses with digital consumers through AI-powered discovery and vendor analytics.',
    image: null,
    tech: ['AI Discovery', 'Vendor Analytics', 'Web Platform'],
    github: 'https://github.com/SamarthRai24/Apnahub',
    live: null,
    featured: false,
  },
]

const ProjectCard = ({ project, index, isInView }) => {
  if (project.featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-card rounded-2xl overflow-hidden border border-primary-700/20 mb-8"
      >
        <div className="grid lg:grid-cols-2">
          {/* Image */}
          <div className="relative h-64 lg:h-auto overflow-hidden bg-dark-100">
            {project.image ? (
              <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-slate-600 text-lg font-mono">{project.title}</span>
              </div>
            )}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 glass px-3 py-1 rounded-full">
              <HiStar className="text-yellow-400 text-sm" />
              <span className="text-xs text-white font-medium">Featured</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 lg:p-8 flex flex-col justify-center">
            <h3 className="text-2xl font-display font-bold text-white mb-3">{project.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t) => (
                <span key={t} className="px-2.5 py-1 text-xs rounded-lg bg-primary-700/20 text-accent-blue border border-primary-700/20">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex gap-3">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2 !px-4 text-xs flex items-center gap-2">
                  <FaGithub /> GitHub
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 !px-4 text-xs flex items-center gap-2">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
      className="glass-card rounded-2xl overflow-hidden group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-dark-100">
        {project.image ? (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-dark-100 to-dark-300">
            <span className="text-slate-600 text-lg font-mono">{project.title[0]}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-display font-bold text-white mb-2">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="px-2 py-0.5 text-[10px] rounded-md bg-primary-700/15 text-accent-blue">
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline !py-1.5 !px-3 text-xs flex items-center gap-1.5">
              <FaGithub /> Code
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary !py-1.5 !px-3 text-xs flex items-center gap-1.5">
              <FaExternalLinkAlt /> Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const featured = projects.filter(p => p.featured)
  const others = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent-purple text-sm font-mono mb-2 block">// projects</span>
          <h2 className="section-heading">
            Featured <span className="gradient-text">Work</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">Projects I've built that showcase my skills and passion</p>
        </motion.div>

        {/* Featured projects */}
        {featured.map((project, idx) => (
          <ProjectCard key={project.title} project={project} index={idx} isInView={isInView} />
        ))}

        {/* Other projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {others.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
