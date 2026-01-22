import React from 'react'
import { motion } from 'framer-motion'

export default function About(){
  const skills = [
    { name: 'React', icon: '⚛️' },
    { name: 'JavaScript', icon: '📜' },
    { name: 'TypeScript', icon: '🔷' },
    { name: 'HTML5', icon: '🏗️' },
    { name: 'CSS3', icon: '🎨' },
    { name: 'Framer Motion', icon: '✨' },
    { name: 'Node.js', icon: '💚' },
    { name: 'APIs', icon: '🔌' }
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >About Me</motion.h2>

        <motion.div
          className="about-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <motion.div className="about-left" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <motion.div className="profile-image" whileHover={{ scale: 1.05 }}>
              <img src="/images/profile.jpg" alt="Profile" />
            </motion.div>
            <div className="about-text">
              <p>
                I'm a passionate developer with a keen eye for detail and a love for creating seamless digital experiences. With 3+ years of experience in web development, I've worked on diverse projects ranging from startups to established companies.
              </p>
              <p>
                I'm committed to writing clean, maintainable code and staying up-to-date with modern web technologies. When I'm not coding, you'll find me exploring new design trends or contributing to open-source projects.
              </p>
            </div>
          </motion.div>

          <motion.div className="skills-section" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3>Technical Skills</h3>
            <ul className="skills">
              {skills.map((skill, i) => (
                <motion.li 
                  key={skill.name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  whileHover={{ x: 6, scale: 1.05 }}
                  className="skill-item"
                >
                  <span className="skill-icon">{skill.icon}</span>
                  <span className="skill-name">{skill.name}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
