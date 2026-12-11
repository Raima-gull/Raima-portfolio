import { useState } from 'react'
import { ArrowUpRight, Github, Mail, Send } from 'lucide-react'
import { Reveal } from '@/components/animations/Reveal'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { profileData } from '@/data'

export function Contact() {
  const [status, setStatus] = useState('')

  const submit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = String(formData.get('subject') || 'Hello, Raima')
    const message = [
      `From: ${formData.get('name')}`,
      `Reply to: ${formData.get('email')}`,
      '',
      String(formData.get('message') || ''),
    ].join('\n')
    window.location.href = `mailto:${profileData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
    setStatus('Your email app should open with a draft ready to send.')
  }

  return (
    <section id="contact" className="section section-dark contact-section">
      <div className="container">
        <Reveal className="contact-heading">
          <SectionHeading eyebrow="Start a conversation" title={profileData.contactTitle} tone="light" />
          <p className="section-description">{profileData.contactDescription}</p>
        </Reveal>

        <div className="contact-layout">
          <Reveal className="contact-details" direction="left">
            <a className="contact-card" href={`mailto:${profileData.email}`}>
              <span className="contact-card-icon"><Mail aria-hidden="true" /></span>
              <span><small className="eyebrow">Email</small><strong>{profileData.email}</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            {profileData.github && <a className="contact-card" href={profileData.github} target="_blank" rel="noreferrer">
              <span className="contact-card-icon"><Github aria-hidden="true" /></span>
              <span><small className="eyebrow">GitHub</small><strong>Explore my work</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>}
            <p className="contact-note">The form opens a draft in your email app; your message is never sent to a third-party service.</p>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <form className="contact-form" onSubmit={submit}>
              <div className="form-row">
                <div className="form-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" required placeholder="Name" /></div>
                <div className="form-field"><label htmlFor="contact-email">Your email</label><input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></div>
              </div>
              <div className="form-field"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" required placeholder="What are you thinking about?" /></div>
              <div className="form-field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="4" required placeholder="Tell me a little about it…" /></div>
              <button className="button button-primary form-submit" type="submit">Create email draft <Send aria-hidden="true" /></button>
              <p className="form-status" role="status" aria-live="polite">{status}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
