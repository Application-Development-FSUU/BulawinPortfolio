import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section id="home" className="hero">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>
            Hi, I'm <span className="highlight">Jake Lourd M. Bulawin</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Full-stack developer creating modern, responsive web applications with exceptional user experiences. I specialize in React, JavaScript, and crafting delightful animations.
        </motion.p>

        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <a className="btn" href="#projects">View My Work</a>
          <a className="btn outline" href="#contact">Get in Touch</a>
          <a className="btn outline" href="/resume.pdf" download>📥 Resume</a>
        </motion.div>
      </div>
    </section>
  )
}
