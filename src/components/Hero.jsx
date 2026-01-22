import React from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <motion.div className="hero-blob blob-1" animate={{ y: [0, 20, 0], x: [0, 10, 0] }} transition={{ duration: 7, repeat: Infinity }} />
        <motion.div className="hero-blob blob-2" animate={{ y: [0, -20, 0], x: [0, -10, 0] }} transition={{ duration: 9, repeat: Infinity, delay: 1 }} />
      </div>
      
      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <p className="hero-subtitle">Welcome to my portfolio</p>
          </motion.div>

          <motion.h1 variants={itemVariants}>
            Hi, I'm <span className="highlight">Jake Lourd M. Bulawin</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-description">
            Full-stack developer creating modern, responsive web applications with exceptional user experiences. I specialize in React, JavaScript, and crafting delightful animations.
          </motion.p>

          <motion.div
            className="hero-ctas"
            variants={itemVariants}
          >
            <motion.a 
              className="btn" 
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              View My Work
            </motion.a>
            <motion.a 
              className="btn outline" 
              href="#contact"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Get in Touch
            </motion.a>
            <motion.a 
              className="btn outline" 
              href="/resume.pdf" 
              download
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              📥 Resume
            </motion.a>
          </motion.div>

          <motion.div variants={itemVariants} className="scroll-indicator">
            <span>Scroll to explore</span>
            <motion.svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <polyline points="6 9 12 15 18 9"></polyline>
            </motion.svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
