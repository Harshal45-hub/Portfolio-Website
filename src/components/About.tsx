import { motion } from 'framer-motion'
import { aboutDetails } from '../utils/constants'
import { FaUserAlt, FaMapMarkerAlt, FaBriefcase, FaEnvelope } from 'react-icons/fa'

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider block mb-2">Get to know me</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">About Me</h2>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <p className="text-slate-300 text-lg leading-relaxed">
              {aboutDetails.bio}
            </p>
            
            <div className="flex flex-col gap-4 mt-4">
              <div className="flex items-center gap-4 text-slate-300">
                <span className="text-blue-500 text-xl"><FaUserAlt /></span>
                <span className="font-medium w-24">Name:</span>
                <span className="text-white">Harshal Sonar</span>
              </div>
              
              <div className="flex items-center gap-4 text-slate-300">
                <span className="text-blue-500 text-xl"><FaMapMarkerAlt /></span>
                <span className="font-medium w-24">Location:</span>
                <span className="text-white">{aboutDetails.location}</span>
              </div>
              
              <div className="flex items-center gap-4 text-slate-300">
                <span className="text-blue-500 text-xl"><FaBriefcase /></span>
                <span className="font-medium w-24">Experience:</span>
                <span className="text-white">1+ Years</span>
              </div>
              
              <div className="flex items-center gap-4 text-slate-300">
                <span className="text-blue-500 text-xl"><FaEnvelope /></span>
                <span className="font-medium w-24">Email:</span>
                <span className="text-white">{aboutDetails.email}</span>
              </div>
            </div>
            
            <div className="mt-6">
              <a href="#experience" className="bg-white/10 hover:bg-white/20 border border-white/10 px-8 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:text-white inline-flex items-center gap-2">
                More About Me <span className="text-blue-400">→</span>
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative flex justify-center"
          >
            {/* 3D Glass Phone Mockup for About Section */}
            <div className="w-[300px] h-[600px] rounded-[40px] bg-gradient-to-br from-white/10 to-white/5 border border-white/20 p-2 shadow-[0_0_50px_rgba(37,99,235,0.15)] backdrop-blur-md relative transform -rotate-6 hover:rotate-0 transition-transform duration-500 overflow-hidden group">
              
              {/* Screen Content */}
              <div className="w-full h-full bg-[#050816]/80 rounded-[32px] border border-white/5 overflow-hidden flex flex-col relative">
                
                {/* Status Bar */}
                <div className="h-8 w-full flex justify-center items-center absolute top-0 z-10 pt-2">
                  <div className="w-24 h-5 bg-black rounded-full"></div>
                </div>
                
                {/* Content */}
                <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-blue-500/30 blur-2xl rounded-full"></div>
                    <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/20 relative z-10 p-1 bg-[#050816]">
                      <img src="https://i.postimg.cc/Vk6zvjmD/harshal.png" alt="Harshal Sonar" className="w-full h-full object-cover rounded-full" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">Harshal Sonar</h3>
                  <p className="text-blue-400 text-sm mb-6">React Native Developer</p>
                  
                  {/* Code snippet decoration */}
                  <div className="bg-[#0f1429] p-4 rounded-xl w-full border border-white/10 text-left text-xs font-mono text-slate-400 overflow-hidden group-hover:border-blue-500/30 transition-colors">
                    <span className="text-blue-400">const</span> <span className="text-white">dev</span> = {'{'}<br/>
                    &nbsp;&nbsp;focus: <span className="text-green-400">'Mobile UI & Backend'</span>,<br/>
                    &nbsp;&nbsp;loves: <span className="text-green-400">'Hooks & Navigations'</span><br/>
                    {'}'};
                  </div>
                </div>
              </div>
              
              {/* Floating Element 1 */}
              <div className="absolute -right-12 top-1/4 w-20 h-20 bg-blue-500/20 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center text-3xl shadow-xl transform rotate-12 animate-[float_4s_ease-in-out_infinite]">
                <FaUserAlt className="text-blue-400" />
              </div>
              
              {/* Floating Element 2 */}
              <div className="absolute -left-8 bottom-1/4 w-16 h-16 bg-violet-500/20 backdrop-blur-xl border border-white/10 rounded-2xl flex items-center justify-center text-2xl shadow-xl transform -rotate-12 animate-[float_5s_ease-in-out_infinite_reverse]">
                <span className="text-violet-400 font-bold">{'</>'}</span>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-600/30 blur-[100px] -z-10 rounded-full"></div>
          </motion.div>
        </div>
        
      </div>
    </section>
  )
}

export default About
