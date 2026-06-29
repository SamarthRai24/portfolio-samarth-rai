import { FaGithub, FaLinkedinIn, FaInstagram, FaHeart } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { Link } from 'react-scroll'

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <Link to="hero" smooth duration={500} className="cursor-pointer">
              <span className="text-lg font-display font-bold gradient-text">&lt;SR /&gt;</span>
            </Link>
            <p className="text-xs text-slate-500 mt-1">Building the future with AI & Code</p>
          </div>

          <div className="flex items-center gap-4">
            {[
              { icon: <FaGithub />, href: 'https://github.com/SamarthRai24' },
              { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/samarth-rai-/' },
              { icon: <FaInstagram />, href: 'https://www.instagram.com/_samarth_rai/' },
              { icon: <FaXTwitter />, href: 'https://x.com/_samarth_rai' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-accent-blue transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>

          <p className="text-xs text-slate-600 flex items-center gap-1">
            Made with <FaHeart className="text-red-400 text-[10px]" /> by Samarth Rai © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
