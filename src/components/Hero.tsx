import { motion } from 'framer-motion'
import { heroDetails, socialLinks } from '../utils/constants'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'
import { FaReact, FaNodeJs } from 'react-icons/fa'
import { SiTypescript } from 'react-icons/si'
import { IoFlame } from 'react-icons/io5'
import Scene3D from '../components/three/Scene3D'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Floating Tech Icon Badges */}
      <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[18%] right-[44%] z-10 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-2xl text-[#61DAFB] shadow-[0_0_20px_rgba(97,218,251,0.3)] pointer-events-none">
        <FaReact className="animate-spin" style={{ animationDuration: '8s' }} />
      </motion.div>
      <motion.div animate={{ y: [0, 14, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute top-[38%] left-[36%] z-10 w-10 h-10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-xl text-[#3178C6] shadow-[0_0_20px_rgba(49,120,198,0.3)] pointer-events-none">
        <SiTypescript />
      </motion.div>
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-[28%] left-[34%] z-10 w-12 h-12 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-2xl text-[#339933] shadow-[0_0_20px_rgba(51,153,51,0.3)] pointer-events-none">
        <FaNodeJs />
      </motion.div>
      <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute bottom-[20%] right-[14%] z-10 w-10 h-10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center text-xl text-orange-400 shadow-[0_0_20px_rgba(251,146,60,0.3)] pointer-events-none">
        <IoFlame />
      </motion.div>
      <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute top-[22%] right-[12%] z-10 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-xs font-bold text-[#3178C6] shadow-[0_0_15px_rgba(49,120,198,0.2)] pointer-events-none">
        TS
      </motion.div>

      {/* 3D Background / Floating Phone Scene */}
      <div className="absolute inset-0 z-0 pointer-events-none md:pointer-events-auto">
        <Scene3D />
      </div>
      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6 pt-12 md:pt-0"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full w-max backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-medium text-emerald-400">Available for new opportunities</span>
          </div>
          
          <div className="flex flex-col gap-2">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight">
              {heroDetails.greeting.split('Harshal').map((part, i) => i === 0 ? <span key={i}>{part}<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-violet-500">Harshal</span></span> : <span key={i}>{part}</span>)}
            </h1>
            <h2 className="text-2xl md:text-3xl font-medium text-slate-300">
              {heroDetails.subtitle}
            </h2>
          </div>
          
          <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
            I build cross-platform mobile applications with React Native (CLI) & TypeScript that solve real-world problems and create meaningful impact.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <a href="#projects" className="bg-gradient-to-r from-blue-600 to-violet-600 text-white px-8 py-3.5 rounded-full font-medium hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              View My Work →
            </a>
            <a href="/resume.pdf" download="Harshal_Sonar_CV.pdf" className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-3.5 rounded-full font-medium transition-colors duration-300 flex items-center gap-2 backdrop-blur-sm">
              Download CV 
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15L12 3M12 15L8 11M12 15L16 11M21 21H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
          
          <div className="flex flex-col gap-3 mt-8">
            <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">Follow me</span>
            <div className="flex gap-4 text-slate-400">
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:scale-110 transition-all duration-300 text-xl"><FaGithub /></a>
              <a href={socialLinks.linkedin} target="_blank" className="hover:text-white hover:scale-110 transition-all duration-300 text-xl"><FaLinkedin /></a>
              <a href={socialLinks.twitter} target="_blank" className="hover:text-white hover:scale-110 transition-all duration-300 text-xl"><FaTwitter /></a>
              <a href="mailto:sonarharshal18@gmail.com" className="hover:text-white hover:scale-110 transition-all duration-300 text-xl"><FaEnvelope /></a>
            </div>
          </div>
        </motion.div>
        
        {/* Right side is intentionally empty to let the 3D scene take space */}
        <div className="hidden md:block"></div>
      </div>
    </section>
  )
}

export default Hero
