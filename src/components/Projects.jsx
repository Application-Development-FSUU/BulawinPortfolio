import React from 'react'
import { motion } from 'framer-motion'

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with product filtering, cart management, and secure checkout. Built with React and Node.js backend.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    icons: ['⚛️', '💚', '🍃', '💳'],
    image: '/images/project1.svg',
    live: '#',
    source: '#'
  },
  {
    title: 'Task Management App',
    description: 'Collaborative task management tool with real-time updates, user authentication, and intuitive drag-and-drop interface.',
    tags: ['React', 'Firebase', 'Framer Motion'],
    icons: ['⚛️', '🔥', '✨'],
    image: '/images/project2.svg',
    live: '#',
    source: '#'
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'Interactive analytics dashboard with real-time data visualization, custom charts, and performance metrics tracking.',
    tags: ['React', 'D3.js', 'APIs', 'Chart.js'],
    icons: ['⚛️', '📊', '🔌', '📈'],
    image: '/images/project3.svg',
    live: '#',
    source: '#'
  },
  {
    title: 'Weather Application',
    description: 'Beautiful weather app with geolocation support, hourly forecasts, and smooth animations powered by OpenWeather API.',
    tags: ['React', 'API', 'Geolocation', 'CSS Animations'],
    icons: ['⚛️', '🔌', '📍', '🎨'],
    image: '/images/project4.svg',
    live: '#',
    source: '#'
  },
  {
    title: 'Social Media Feed',
    description: 'Responsive social media feed with infinite scroll, like/comment functionality, and optimized image loading.',
    tags: ['React', 'Redux', 'Responsive', 'Optimization'],
    icons: ['⚛️', '🔄', '📱', '⚡'],
    image: '/images/project5.svg',
    live: '#',
    source: '#'
  },
  {
    title: 'Portfolio Website',
    description: 'Modern portfolio template with smooth scrolling, animated sections, and mobile-optimized design.',
    tags: ['React', 'Framer Motion', 'Responsive', 'SEO'],
    icons: ['⚛️', '✨', '📱', '🔍'],
    image: '/images/project6.svg',
    live: '#',
    source: '#'
  }
]

export default function Projects(){
  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>Featured Projects</motion.h2>

        <div className="project-grid">
          {projects.map((p, i) => (
            <motion.article key={p.title} className="project-card"
              whileHover={{ y: -6 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
            >
              <div className="project-media" style={{backgroundImage:`url(${p.image})`}} />
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tags">
                  {p.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
                <div className="tech-icons">
                  {p.icons.map((icon, idx) => (
                    <motion.span
                      key={idx}
                      className="tech-icon"
                      whileHover={{ scale: 1.3, rotate: 10 }}
                      title={p.tags[idx]}
                    >
                      {icon}
                    </motion.span>
                  ))}
                </div>
                <div className="card-actions">
                  <a className="btn small" href={p.live}>🔗 Live Demo</a>
                  <a className="btn small outline" href={p.source}>⭐ Source</a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
