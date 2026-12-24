import { useState, useEffect, useRef } from 'react'
import {
  FiMessageSquare,
  FiX,
  FiSend,
  FiDownload,
  FiMail,
  FiExternalLink,
  FiRefreshCw,
  FiUser,
  FiChevronRight,
} from 'react-icons/fi'
import { PROFILE_INFO, QUICK_PROMPTS, RecruiterAction } from '../data/recruiterKnowledge'
import { ChatMessage, sendChatMessage, isGeminiConfigured } from '../services/recruiterBotService'

export default function RecruiterChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: `**Welcome! I'm Souhail's Portfolio Agent.**\n\nI'm here to assist recruiters and hiring teams. Souhail has **graduated with his Software Engineering degree** and is available immediately for **Full-Time roles**. Ask about his **stack, availability, experience, or projects**.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      actions: [
        { label: 'Download Resume (PDF)', actionType: 'download', value: PROFILE_INFO.cvUrl, icon: 'download' },
        { label: 'Contact Souhail', actionType: 'link', value: `mailto:${PROFILE_INFO.email}`, icon: 'mail' },
      ],
      quickReplies: QUICK_PROMPTS,
    },
  ])

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const hasAi = isGeminiConfigured()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasInteracted && !isOpen) setShowTooltip(true)
    }, 8000)
    return () => clearTimeout(timer)
  }, [hasInteracted, isOpen])

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => inputRef.current?.focus(), 150)
    }
  }, [messages, loading, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const handleOpen = () => {
    setIsOpen(true)
    setShowTooltip(false)
    setHasInteracted(true)
  }

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome-' + Date.now(),
        sender: 'bot',
        text: `Conversation refreshed! How can I help you explore Souhail's qualifications today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actions: [
          { label: 'Download Resume (PDF)', actionType: 'download', value: PROFILE_INFO.cvUrl, icon: 'download' },
          { label: 'Send an Email', actionType: 'link', value: `mailto:${PROFILE_INFO.email}`, icon: 'mail' },
        ],
        quickReplies: QUICK_PROMPTS,
      },
    ])
  }

  const handleSend = async (userText?: string) => {
    const query = (userText || input).trim()
    if (!query || loading) return

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const response = await sendChatMessage(query, messages)
      setMessages(prev => [
        ...prev,
        {
          id: 'bot-' + Date.now(),
          sender: 'bot',
          text: response.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions: response.actions,
          quickReplies: response.quickReplies,
        },
      ])
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: 'bot-err-' + Date.now(),
          sender: 'bot',
          text: `I'm having trouble processing that right now. Reach Souhail directly at [${PROFILE_INFO.email}](mailto:${PROFILE_INFO.email}).`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions: [{ label: 'Download Resume', actionType: 'download', value: PROFILE_INFO.cvUrl, icon: 'download' }],
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleActionClick = (action: RecruiterAction) => {
    if (action.actionType === 'question') {
      handleSend(action.value)
    } else if (action.actionType === 'download') {
      const link = document.createElement('a')
      link.href = action.value
      link.download = 'Abdennebi_Souhail_CV.pdf'
      link.click()
    } else if (action.actionType === 'link') {
      if (action.value.startsWith('#')) {
        document.querySelector(action.value)?.scrollIntoView({ behavior: 'smooth' })
        if (window.innerWidth < 700) setIsOpen(false)
      } else {
        window.open(action.value, '_blank', 'noreferrer')
      }
    }
  }

  const renderFormattedText = (content: string) => (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {content.split('\n').map((line, idx) => {
        if (!line.trim()) return <div key={idx} className="h-1" />
        const parts = line.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g)
        return (
          <p key={idx}>
            {parts.map((part, pIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={pIdx} className="font-semibold text-sand">
                    {part.slice(2, -2)}
                  </strong>
                )
              }
              if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
                const label = part.substring(1, part.indexOf(']('))
                const url = part.substring(part.indexOf('](') + 2, part.length - 1)
                return (
                  <a
                    key={pIdx}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sunset underline font-medium"
                  >
                    {label}
                  </a>
                )
              }
              return part
            })}
          </p>
        )
      })}
    </div>
  )

  return (
    <>
      {/* Floating Launcher */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
        {showTooltip && !isOpen && (
          <div className="mb-3 max-w-[260px] card p-3 border-sunset/50 shadow-glow text-xs flex items-start gap-2">
            <button type="button" onClick={handleOpen} className="text-left flex-1">
              <p className="font-semibold text-sand mb-0.5">Recruiter Agent</p>
              <p className="text-sand-muted">
                Ask about Souhail&apos;s stack, availability, or CV.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              className="text-sand-muted hover:text-sand p-0.5"
              aria-label="Dismiss chat hint"
            >
              <FiX aria-hidden="true" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => (isOpen ? setIsOpen(false) : handleOpen())}
          className="btn btn-primary p-3.5 rounded-full shadow-glow"
          aria-label={isOpen ? 'Close recruiter assistant' : 'Open recruiter assistant'}
        >
          {isOpen ? (
            <FiX size={22} aria-hidden="true" />
          ) : (
            <FiMessageSquare size={22} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="Recruiter assistant chat"
          className="fixed bottom-20 right-4 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[80vh] flex flex-col card border-sand/20 shadow-glow overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 bg-night border-b border-sand/10 flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl text-sand tracking-wide leading-none">
                Souhail&apos;s Agent
              </h3>
              <p className="text-xs text-sand-muted mt-0.5">
                {hasAi ? 'AI Powered' : 'Recruiter Bot'} · Ready to help
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-secondary p-2 border-sand/20"
                title="Reset conversation"
                aria-label="Reset conversation"
              >
                <FiRefreshCw size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="btn btn-secondary p-2 border-sand/20"
                title="Close chat"
                aria-label="Close chat"
              >
                <FiX size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="max-w-[88%]">
                  <div
                    className={`p-3 rounded-md text-sm ${
                      msg.sender === 'user'
                        ? 'bg-sunset text-night font-medium'
                        : 'bg-night text-sand-muted border border-sand/10'
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      renderFormattedText(msg.text)
                    )}
                  </div>
                  <span className="text-[10px] text-sand-muted mt-1 px-1 block">
                    {msg.timestamp}
                  </span>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {msg.actions.map((act, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleActionClick(act)}
                          className="btn btn-secondary py-1 px-2.5 text-xs"
                        >
                          {act.icon === 'download' && <FiDownload size={12} aria-hidden="true" />}
                          {act.icon === 'mail' && <FiMail size={12} aria-hidden="true" />}
                          {act.icon === 'external' && <FiExternalLink size={12} aria-hidden="true" />}
                          {act.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full bg-night border border-sand/20 text-sand flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <FiUser size={12} />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="text-xs text-sand-muted px-1" role="status">
                Thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Replies */}
          <div className="px-3 py-2 bg-night border-t border-sand/10">
            <p className="text-[11px] text-sand-muted mb-1 flex items-center gap-1">
              <FiChevronRight size={11} aria-hidden="true" /> Topics:
            </p>
            <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  disabled={loading}
                  className="tag whitespace-nowrap bg-transparent hover:border-sunset hover:text-sand cursor-pointer shrink-0 disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={e => {
              e.preventDefault()
              handleSend()
            }}
            className="p-3 bg-night border-t border-sand/10 flex items-center gap-2"
          >
            <label htmlFor="chat-input" className="sr-only">
              Ask a question
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about skills, availability, projects..."
              className="field-input py-2 text-sm"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="btn btn-primary p-2.5 shrink-0"
              aria-label="Send message"
            >
              <FiSend size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
