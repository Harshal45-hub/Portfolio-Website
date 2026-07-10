import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'
import { socialLinks } from '../utils/constants'

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] -z-10 rounded-full mix-blend-screen"></div>
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-600/20 blur-[120px] -z-10 rounded-full mix-blend-screen"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">amazing</span> together!</h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision. Let's create an impact.
            </p>
            
            <div className="flex flex-col gap-6 mb-10">
              <a href="mailto:sonarharshal18@gmail.com" className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors w-max group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-blue-500/20 group-hover:border-blue-500/50 transition-all text-xl">
                  <FaEnvelope className="text-blue-400" />
                </div>
                <span className="text-lg font-medium tracking-wide">sonarharshal18@gmail.com</span>
              </a>
              
              <a href={socialLinks.github} target="_blank" className="flex items-center gap-4 text-slate-300 hover:text-white transition-colors w-max group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-blue-500/20 group-hover:border-blue-500/50 transition-all text-xl">
                  <FaGithub className="text-blue-400" />
                </div>
                <span className="text-lg font-medium tracking-wide">Harshal45-hub</span>
              </a>
            </div>
            
            <div className="flex gap-4">
              <a href={socialLinks.github} target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-slate-300 hover:bg-white hover:text-black transition-all"><FaGithub /></a>
              <a href={socialLinks.linkedin} target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-slate-300 hover:bg-[#0077b5] hover:text-white transition-all"><FaLinkedin /></a>
              <a href={socialLinks.twitter} target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-slate-300 hover:bg-[#1da1f2] hover:text-white transition-all"><FaTwitter /></a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 md:p-10 border border-white/10 bg-[#0a0f24]/60 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full"></div>
            
            <form className="relative z-10 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all" placeholder="Ravi Kumar" />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all" placeholder="ravi.kumar@example.com" />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-400 uppercase tracking-wider">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              
              <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold py-4 rounded-xl mt-2 transition-all transform hover:scale-[1.02] shadow-[0_10px_20px_-10px_rgba(59,130,246,0.5)]">
                Send Message
              </button>
            </form>
          </motion.div>
          
        </div>
        
      </div>
    </section>
  )
}

export default Contact
