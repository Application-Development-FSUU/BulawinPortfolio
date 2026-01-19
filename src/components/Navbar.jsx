import React, {useState} from 'react'

export default function Navbar(){
  const [open, setOpen] = useState(false)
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
        <a className="brand" href="#home" onClick={(e) => handleLink(e, '#home')}>
          Portfolio
        </a>
        <nav className={`links ${open? 'open':''}`} role="navigation">
          {links.map(l => (
            <a 
              key={l.to} 
              href={l.to} 
              onClick={(e)=>handleLink(e,l.to)}
              aria-label={`Navigate to ${l.label}`}
            >   
              {l.label}
            </a>
          ))}
        </nav>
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
    </header>
  )
}
