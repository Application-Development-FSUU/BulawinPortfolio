import React, {useState, useEffect} from 'react'
import { motion } from 'framer-motion'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    // Load theme from localStorage on mount
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const links = [
    {to:'#home', label:'Home'},
    {to:'#about', label:'About'},
    {to:'#projects', label:'Projects'},
    {to:'#contact', label:'Contact'},
  ]

  const handleLink = (e, to) => {
    e.preventDefault()
    setOpen(false)
    const target = document.querySelector(to)
    if(target) target.scrollIntoView({behavior:'smooth'})
  }

  const toggleMenu = () => setOpen(!open)

  return (
    <header className="nav" role="banner">
      <div className="nav-inner">
        <motion.a 
          className="brand" 
          href="#home" 
          onClick={(e) => handleLink(e, '#home')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="brand-icon">💻</span>
          <span className="brand-text">Portfolio</span>
        </motion.a>
        <nav className={`links ${open? 'open':''}`} role="navigation">
          {links.map(l => (
            <motion.a 
              key={l.to} 
              href={l.to} 
              onClick={(e)=>handleLink(e,l.to)}
              aria-label={`Navigate to ${l.label}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >   
              {l.label}
            </motion.a>
          ))}
        </nav>
        <div className="nav-controls">
          <motion.button 
            className="theme-toggle" 
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </motion.button>
          <button 
            className={`menu-btn ${open ? 'open' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="nav"
          >
            <span className="burger" />
          </button>
        </div>
      </div>
    </header>
  )
}
