import React, {useState} from 'react'
import { motion } from 'framer-motion'

export default function Contact(){
  const [formState, setFormState] = useState({name: '', email: '', subject: '', message: ''})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const {name, value} = e.target
    setFormState(prev => ({...prev, [name]: value}))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if(!formState.name || !formState.email || !formState.message) return
    
    // Open mailto with form data
    const subject = encodeURIComponent(formState.subject || 'Contact Request')
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)
    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`
    
    setSubmitted(true)
    setFormState({name: '', email: '', subject: '', message: ''})
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>Let's Work Together</motion.h2>

        <motion.p
          className="lead"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          style={{marginBottom: '40px'}}
        >
          Have a project in mind? I'd love to hear about it. Feel free to reach out, and I'll get back to you as soon as possible.
        </motion.p>

        {submitted ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{padding: '20px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.5)', borderRadius: '8px', color: 'var(--success)'}}>
            ✓ Thanks for your message! I'll be in touch soon.
          </motion.div>
        ) : (
          <motion.form onSubmit={handleSubmit} className="contact-form" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div>
              <label htmlFor="name" style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>Name</label>
              <input 
                id="name"
                name="name" 
                placeholder="Your name" 
                value={formState.name}
                onChange={handleChange}
                required 
              />
            </div>
            <div>
              <label htmlFor="email" style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>Email</label>
              <input 
                id="email"
                name="email" 
                type="email"
                placeholder="your@email.com" 
                value={formState.email}
                onChange={handleChange}
                required 
              />
            </div>
            <div>
              <label htmlFor="subject" style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>Subject</label>
              <input 
                id="subject"
                name="subject" 
                placeholder="Project inquiry, collaboration, etc." 
                value={formState.subject}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="message" style={{display: 'block', marginBottom: '8px', color: 'var(--text-secondary)'}}>Message</label>
              <textarea 
                id="message"
                name="message" 
                placeholder="Tell me about your project..." 
                rows="6"
                value={formState.message}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-actions">
              <button className="btn" type="submit">Send Message</button>
            </div>
          </motion.form>
        )}
      </div>
    </section>
  )
}
