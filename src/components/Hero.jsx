import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { HiArrowDown, HiDownload } from 'react-icons/hi'
import ParticleBackground from './ParticleBackground'

const socials = [
  { icon: <FaGithub />, href: 'https://github.com/SamarthRai24', label: 'GitHub' },
  { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/samarth-rai-/', label: 'LinkedIn' },
  { icon: <FaInstagram />, href: 'https://www.instagram.com/_samarth_rai/', label: 'Instagram' },
  { icon: <FaXTwitter />, href: 'https://x.com/_samarth_rai', label: 'Twitter' },
]

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <ParticleBackground />

      {/* Gradient orbs */}
      <div className="absolute top-20 right-1/4 w-96 h-96 bg-primary-700/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-accent-purple/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-accent-blue mb-6">
                <span className="glow-dot" />
                Available for Opportunities
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-4"
            >
              Hi, I'm{' '}
              <span className="gradient-text">Samarth Rai</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-accent-cyan font-medium mb-4 font-mono"
            >
              AI & ML Student | Full Stack Developer
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-400 text-base md:text-lg max-w-xl mb-8 leading-relaxed"
            >
              I build intelligent web applications, AI-powered solutions, and innovative digital products that solve real-world problems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Link to="projects" smooth duration={500} offset={-80}>
                <button className="btn-primary flex items-center gap-2">
                  View Projects
                  <HiArrowDown className="text-sm" />
                </button>
              </Link>
              <Link to="contact" smooth duration={500} offset={-80}>
                <button className="btn-outline">Contact Me</button>
              </Link>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <button className="btn-outline flex items-center gap-2">
                  <HiDownload /> Resume
                </button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4"
            >
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-accent-blue hover:border-accent-blue/30 transition-all duration-300 hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-primary-700 via-accent-purple to-accent-cyan opacity-20 blur-xl animate-pulse-glow" />
              
              {/* Image container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-primary-700/30 shadow-glow-lg">
                <img
                  src="/profile.jpg"
                  alt="Samarth Rai"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -right-4 top-8 glass-card px-3 py-2 rounded-xl"
              >
                <span className="text-xs font-mono text-accent-cyan">AI/ML</span>
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -left-4 bottom-12 glass-card px-3 py-2 rounded-xl"
              >
                <span className="text-xs font-mono text-accent-purple">Full Stack</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link to="about" smooth duration={500} offset={-80} className="cursor-pointer">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-slate-600 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-accent-blue" />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  )
}

export default Hero
