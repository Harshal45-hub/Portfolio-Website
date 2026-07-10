import { motion } from 'framer-motion'
import { techStack } from '../utils/constants'

const TechStack = () => {
  return (
    <section id="tech" className="py-24 relative overflow-hidden bg-[#050816]/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider block mb-2">By the tools</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">My Tech Stack</h2>
            <p className="text-slate-400 mt-4 max-w-md">Technologies I work with to build robust mobile applications.</p>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-6">
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 group hover:bg-white/10 transition-colors backdrop-blur-sm cursor-pointer"
            >
              <div 
                className="text-4xl group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-300"
                style={{ color: tech.color }}
              >
                <tech.icon />
              </div>
              <span className="text-xs font-medium text-slate-300 group-hover:text-white text-center">{tech.name}</span>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  )
}

export default TechStack
