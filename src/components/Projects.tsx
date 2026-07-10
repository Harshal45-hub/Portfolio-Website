import { motion } from 'framer-motion'
import { projects } from '../utils/constants'
import { useState } from 'react'

const PhoneMockup = ({ images }: { images: string[] }) => {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <div className="relative flex justify-center items-center w-full h-[400px] md:h-[500px]">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent blur-3xl opacity-50"></div>
      
      <div className="relative w-[220px] h-[450px] md:w-[250px] md:h-[510px] perspective-1000">
        <motion.div 
          className="w-full h-full bg-[#111] rounded-[36px] p-2 shadow-2xl border border-white/20 relative z-10"
          initial={{ rotateY: 15, rotateX: 5 }}
          whileHover={{ rotateY: 0, rotateX: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Notch */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[80px] h-[20px] bg-black rounded-b-[10px] z-20 flex justify-center items-center">
            <div className="w-10 h-1.5 bg-[#222] rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-blue-900 rounded-full ml-2"></div>
          </div>
          
          {/* Screen Content */}
          <div className="w-full h-full bg-[#050816] rounded-[28px] overflow-hidden relative">
            {images.map((img, i) => (
              <motion.img 
                key={i}
                src={img} 
                alt="App Screen" 
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: activeIdx === i ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              />
            ))}
          </div>
          
          {/* Side Buttons */}
          <div className="absolute -left-1 top-24 w-1 h-8 bg-gray-800 rounded-l-md"></div>
          <div className="absolute -left-1 top-36 w-1 h-12 bg-gray-800 rounded-l-md"></div>
          <div className="absolute -left-1 top-52 w-1 h-12 bg-gray-800 rounded-l-md"></div>
          <div className="absolute -right-1 top-32 w-1 h-16 bg-gray-800 rounded-r-md"></div>
        </motion.div>
      </div>

      {/* Screen Nav Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full">
        {images.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setActiveIdx(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIdx === i ? 'bg-white w-4' : 'bg-white/40 hover:bg-white/70'}`}
          />
        ))}
      </div>
    </div>
  )
}

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-blue-500 font-semibold text-sm uppercase tracking-wider block mb-2">Things I've built</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Featured Projects</h2>
          </motion.div>
          
          <motion.a 
            href="https://github.com/Harshal45-hub" target="_blank"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-2.5 rounded-full backdrop-blur-sm transition-all text-slate-300 hover:text-white"
          >
            View All Projects →
          </motion.a>
        </div>
        
        <div className="flex flex-col gap-20">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`glass-card bg-gradient-to-br ${project.color} border border-white/10 p-1 lg:p-0 flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} overflow-hidden group`}
            >
              <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  {project.id === 'dripnxt' && (
                    <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white font-bold text-xl drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">💧</div>
                  )}
                  {project.id === 'farmlink' && (
                    <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold text-xl drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">🍃</div>
                  )}
                  {project.id === 'videostreaming' && (
                    <div className="w-10 h-10 rounded-xl bg-purple-500 flex items-center justify-center text-white font-bold text-xl drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">🎬</div>
                  )}
                  <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                </div>
                
                <p className="text-blue-400 font-medium text-sm mb-6">{project.type}</p>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">{project.description}</p>
                
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                      <span className="text-blue-500 text-xs">✓</span> {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-medium text-slate-300 bg-black/40 border border-white/5 px-3 py-1 rounded-full">{t}</span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <a href="#" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors box-glow">
                    Live Demo
                  </a>
                  <a href={project.githubUrl} target="_blank" className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors">
                    GitHub
                  </a>
                </div>
              </div>
              
              <div className="flex-1 bg-black/20 p-8 md:p-12 relative overflow-hidden flex items-center justify-center">
                <PhoneMockup images={project.images} />
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  )
}

export default Projects
