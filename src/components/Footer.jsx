import React from 'react'

export default function Footer(){
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          © {currentYear} Bulawin. Crafted with React, Framer Motion & ❤️
        </p>
      </div>
    </footer>
  )
}
