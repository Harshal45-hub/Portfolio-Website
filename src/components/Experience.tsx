import { motion } from 'framer-motion'
import { experience } from '../utils/constants'

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#050816]/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider block mb-2">My Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Experience</h2>
        </motion.div>
        
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/0 via-blue-500/50 to-blue-500/0 md:-translate-x-1/2"></div>
          
          <div className="flex flex-col gap-12">
            {experience.map((exp, index) => (
              <motion.div 
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} items-center`}
              >
                {/* Center Dot */}
                <div className="absolute left-[-4px] md:left-1/2 w-2 h-2 rounded-full bg-blue-500 md:-translate-x-1/2 z-10 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
                  <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                </div>
                
                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                  <div className="glass-card p-6 md:p-8 relative group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-violet-500/5 group-hover:to-blue-500/5 transition-all duration-500"></div>
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4">
                      {exp.duration}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                    <h4 className="text-sm font-medium text-slate-400 mb-4">{exp.company}</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {exp.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  )
}

export default Experience
