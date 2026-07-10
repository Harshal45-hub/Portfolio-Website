import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../utils/constants'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent ${scrolled ? 'bg-[#050816]/80 backdrop-blur-md border-white/10 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold tracking-tighter flex items-baseline gap-1">
          HS<span className="text-blue-500 text-3xl leading-none">.</span><span className="text-blue-500 text-base font-medium tracking-normal ml-[2px]">dev</span>
        </a>
        
        <div className="hidden md:flex gap-8 items-center bg-white/5 px-6 py-2 rounded-full border border-white/10 backdrop-blur-sm">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
            >
              {link.title}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
          ))}
        </div>
        
        <div className="hidden md:flex">
          <a href="#contact" className="bg-white/10 hover:bg-white/20 border border-white/10 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 box-glow hover:text-white flex items-center gap-2">
            Let's Talk <span className="text-blue-400">→</span>
          </a>
        </div>
        
        {/* Mobile Toggle */}
        <button className="md:hidden text-2xl text-slate-300" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#050816]/95 backdrop-blur-xl border-b border-white/10 flex flex-col py-6 px-6 gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.id} 
                href={`#${link.id}`}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.title}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
