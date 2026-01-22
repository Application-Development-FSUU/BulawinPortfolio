import React, {useState} from 'react'
import { motion } from 'framer-motion'

export default function Contact(){
  const [formState, setFormState] = useState({name: '', email: '', subject: '', message: ''})
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}
    if (!formState.name.trim()) newErrors.name = 'Name is required'
    if (!formState.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) newErrors.email = 'Invalid email'
    if (!formState.message.trim()) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleChange = (e) => {
    const {name, value} = e.target
    setFormState(prev => ({...prev, [name]: value}))
    if (errors[name]) setErrors(prev => ({...prev, [name]: ''}))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    const subject = encodeURIComponent(formState.subject || 'Contact Request')
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`)
    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`
    
    setSubmitted(true)
    setFormState({name: '', email: '', subject: '', message: ''})
    setErrors({})
    setTimeout(() => setSubmitted(false), 3000)
  }

  const inputVariants = {
    focus: { scale: 1.02, boxShadow: '0 0 0 4px rgba(99, 102, 241, 0.2)' }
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
        >
          Have a project in mind? I'd love to hear about it. Feel free to reach out, and I'll get back to you as soon as possible.
        </motion.p>

        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="success-message"
          >
            <span className="success-icon">✓</span>
            <div>
              <h4>Thanks for your message!</h4>
              <p>I'll be in touch soon.</p>
            </div>
          </motion.div>
        ) : (
          <motion.form onSubmit={handleSubmit} className="contact-form" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <motion.input 
                type="text"
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                placeholder="Your name"
                variants={inputVariants}
                whileFocus="focus"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <motion.input 
                type="email"
                id="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                placeholder="your-email@example.com"
                variants={inputVariants}
                whileFocus="focus"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <motion.input 
                type="text"
                id="subject"
                name="subject"
                value={formState.subject}
                onChange={handleChange}
                placeholder="Project inquiry"
                variants={inputVariants}
                whileFocus="focus"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <motion.textarea 
                id="message"
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows="5"
                variants={inputVariants}
                whileFocus="focus"
                className={errors.message ? 'error' : ''}
              />
              {errors.message && <span className="error-message">{errors.message}</span>}
            </div>

            <motion.button 
              type="submit"
              className="btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>
          </motion.form>
        )}
      </div>
    </section>
  )
}
