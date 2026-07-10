import { navLinks, socialLinks } from '../utils/constants'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#050816] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="flex flex-col items-center md:items-start gap-4">
          <a href="#home" className="text-3xl font-bold tracking-tighter flex items-baseline gap-1 text-white">
            HS<span className="text-blue-500 text-4xl leading-none">.</span><span className="text-blue-500 text-lg font-medium tracking-normal ml-[2px]">dev</span>
          </a>
          <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Harshal Sonar. All rights reserved.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {link.title}
            </a>
          ))}
        </div>
        
        <div className="flex gap-4">
          <a href={socialLinks.github} target="_blank" className="text-slate-400 hover:text-white transition-colors text-lg"><FaGithub /></a>
          <a href={socialLinks.linkedin} target="_blank" className="text-slate-400 hover:text-[#0077b5] transition-colors text-lg"><FaLinkedin /></a>
          <a href={socialLinks.twitter} target="_blank" className="text-slate-400 hover:text-[#1da1f2] transition-colors text-lg"><FaTwitter /></a>
        </div>
        
      </div>
    </footer>
  )
}

export default Footer
