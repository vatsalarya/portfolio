import { useId, useState } from 'react'
import { LuSend } from 'react-icons/lu'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { profile } from '../../data/profile'
import styles from './Contact.module.css'

// Optional form backend (e.g. Formspree). See .env.example.
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

const STATUS_MESSAGES = {
  sent: "Thanks, your message was sent. I'll reply as soon as I can.",
  mailto: 'Your email app should open with the message ready to send.',
  error: `Something went wrong and the message was not sent. Please email me at ${profile.email}.`,
}

export default function Contact() {
  const emailId = useId()
  const messageId = useId()
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const { email, message } = Object.fromEntries(new FormData(form))

    // No backend configured: hand the message to the visitor's email app.
    if (!ENDPOINT) {
      const subject = encodeURIComponent('Message from your portfolio')
      const body = encodeURIComponent(`${message}\n\nReply to: ${email}`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, message }),
      })
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <div className={styles.illustration}>
        <img src="https://i.ibb.co/znvjzQd/unnamed.png" alt="" loading="lazy" decoding="async" />
      </div>

      <div className={styles.card}>
        <SectionHeading id="contact-title">Contact</SectionHeading>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor={emailId}>Email</label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={messageId}>Message</label>
            <textarea id={messageId} name="message" rows={6} placeholder="How can I help?" required />
          </div>

          <Button type="submit" disabled={status === 'sending'}>
            <LuSend aria-hidden="true" />
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </Button>

          {/* A live region so screen readers announce the result. */}
          <p className={styles.status} data-status={status} role="status">
            {STATUS_MESSAGES[status]}
          </p>
        </form>
      </div>
    </section>
  )
}
