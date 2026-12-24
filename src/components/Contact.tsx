import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiSend, FiMapPin, FiClock, FiCheckCircle } from 'react-icons/fi'
import { useToast } from './ToastProvider'

const CONTACT_CARDS = [
  { icon: FiMail, label: 'Email', value: 'souhailabdennebi2@gmail.com', href: 'mailto:souhailabdennebi2@gmail.com' },
  { icon: FiPhone, label: 'Phone / WhatsApp', value: '+216 52 999 688', href: 'tel:+21652999688' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'souhail-abdennebi', href: 'https://www.linkedin.com/in/souhail-abdennebi-856541229/' },
  { icon: FiGithub, label: 'GitHub', value: 'souhail210301', href: 'https://github.com/souhail210301' },
  { icon: FiMapPin, label: 'Location', value: 'Tunisia (Open to Relocation)' },
  { icon: FiClock, label: 'Availability', value: 'Immediate / Full-Time' },
]

type FormErrors = {
  name?: string
  email?: string
  message?: string
}

export default function Contact() {
  const toast = useToast()
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Full-Time Software Engineer',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const validate = () => {
    const next: FormErrors = {}
    if (!formState.name.trim()) next.name = 'Please enter your name or company.'
    if (!formState.email.trim()) {
      next.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (formState.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters so I can respond helpfully.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormState(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
    if (status === 'sent') setStatus('idle')
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!validate()) {
      e.preventDefault()
      return
    }
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      e.preventDefault()
      setStatus('sending')
      setTimeout(() => {
        setStatus('sent')
        window.location.href = `mailto:souhailabdennebi2@gmail.com?subject=${encodeURIComponent(
          formState.subject + ' - Opportunity for Souhail'
        )}&body=${encodeURIComponent(
          'From: ' + formState.name + ' (' + formState.email + ')\n\n' + formState.message
        )}`
        toast.success('Opening your email client to send message!')
      }, 600)
    } else {
      setStatus('sending')
      toast.success('Message sent! I will get back to you soon.')
    }
  }

  return (
    <div className="container-responsive">
      <div className="section-header">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">
          Graduated Software Engineer ready for new challenges — let&apos;s connect.
        </p>
      </div>

      {/* Availability Banner */}
      <div className="card p-4 mb-8 flex items-start sm:items-center gap-3 border-l-4 border-l-sunset">
        <FiCheckCircle className="text-sunset shrink-0 mt-0.5 sm:mt-0" size={20} aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold text-sand">
            Available Immediately for Full-Time Roles
          </p>
          <p className="text-xs text-sand-muted mt-0.5">
            Open for Software Engineer, Full Stack, Backend, or DevOps roles (Remote, Hybrid, or On-site with relocation).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 bp:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Cards */}
        <div className="bp:col-span-5 space-y-3">
          {CONTACT_CARDS.map(item => {
            const inner = (
              <>
                <div className="p-2.5 rounded-sm bg-night border border-sunset/40 text-sunset shrink-0">
                  <item.icon size={18} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-sand-muted">{item.label}</p>
                  <p className="text-sm font-semibold text-sand truncate">{item.value}</p>
                </div>
              </>
            )
            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                className="card card-interactive p-4 flex items-center gap-4 no-underline"
              >
                {inner}
              </a>
            ) : (
              <div key={item.label} className="card p-4 flex items-center gap-4">
                {inner}
              </div>
            )
          })}
        </div>

        {/* Right: Contact Form */}
        <div className="bp:col-span-7">
          <div className="card p-6 sm:p-8">
            <h3 className="font-display text-2xl text-sand tracking-wide mb-5">
              Send a Direct Message
            </h3>

            {status === 'sent' && (
              <div
                role="status"
                aria-live="polite"
                className="mb-5 p-4 rounded-sm bg-night border border-sunset/60 text-sm text-sand flex items-center gap-2"
              >
                <FiCheckCircle className="text-sunset shrink-0" aria-hidden="true" />
                <span>Message ready to send — thanks for reaching out!</span>
              </div>
            )}

            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              action="/success"
              noValidate
              className="space-y-4"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value="contact" />
              <input type="text" name="bot-field" className="hidden" tabIndex={-1} aria-hidden="true" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="field-label">
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formState.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Recruiter or Company Name"
                    className="field-input"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="field-error">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="field-label">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="recruiter@company.com"
                    className="field-input"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="field-error">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="field-label">
                  Opportunity Type
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleChange}
                  className="field-input"
                >
                  <option value="Full-Time Software Engineer">Full-Time Software Engineer Position</option>
                  <option value="Full Stack Developer Role">Full Stack Developer Role</option>
                  <option value="Backend / Microservices Opportunity">Backend / Microservices Opportunity</option>
                  <option value="Frontend Developer Role">Frontend Developer Role</option>
                  <option value="Freelance / Contract Opportunity">Freelance / Contract Opportunity</option>
                  <option value="General Recruiter Inquiry">General Recruiter Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="field-label">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about the position, team, tech stack, or location..."
                  className="field-input resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="field-error">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn btn-primary w-full py-3"
              >
                {status === 'sending' ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 border-2 border-night border-t-transparent rounded-full animate-spin"
                    />
                    Sending...
                  </>
                ) : status === 'sent' ? (
                  <>
                    <FiCheckCircle aria-hidden="true" /> Sent
                  </>
                ) : (
                  <>
                    <FiSend aria-hidden="true" /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
