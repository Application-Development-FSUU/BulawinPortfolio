import React from 'react'
import { motion } from 'framer-motion'

export default function Footer(){
  const currentYear = new Date().getFullYear()
  const socials = [
    { icon: '🐙', label: 'GitHub', url: 'https://github.com' },
    { icon: '💼', label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: '𝕏', label: 'Twitter', url: 'https://twitter.com' },
    { icon: '✉️', label: 'Email', url: 'mailto:your-email@example.com' }
  ]
  
  return (
    <footer className="site-footer">
      <div className="container">
        <motion.div 
          className="footer-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="social-links">
            {socials.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                whileHover={{ scale: 1.2, y: -3 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <span className="social-icon">{social.icon}</span>
              </motion.a>
            ))}
          </div>
          <p>
            © {currentYear} Bulawin. Crafted with React, Framer Motion & ❤️
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
