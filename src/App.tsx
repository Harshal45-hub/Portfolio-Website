import { useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
// @ts-ignore
import Lenis from '@studio-freight/lenis'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  // Initialize smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <div className="bg-[#050816] min-h-screen text-slate-100 font-sans selection:bg-blue-500/30 overflow-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-violet-500 z-[100] origin-left"
        style={{ scaleX }}
      />
      
      {/* Custom Cursor (Optional but cool for Awwwards feel) */}
      
      <Navbar />
      <CustomCursor />
      <main>
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Achievements />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
