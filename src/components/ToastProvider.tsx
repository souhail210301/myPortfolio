import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { FiCheckCircle, FiXCircle, FiInfo, FiX } from 'react-icons/fi'

type ToastType = 'success' | 'error' | 'info'

type Toast = {
  id: string
  type: ToastType
  message: string
}

type ToastContextType = {
  success: (message: string) => void
  error: (message: string) => void
  info: (message: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = useCallback((type: ToastType, message: string) => {
    const id = Math.random().toString(36).slice(2)
    setToasts(prev => [...prev, { id, type, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 4000)
  }, [])

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  const value = {
    success: (msg: string) => addToast('success', msg),
    error: (msg: string) => addToast('error', msg),
    info: (msg: string) => addToast('info', msg),
  }

  const icons = {
    success: <FiCheckCircle className="text-sunset shrink-0 mt-0.5" aria-hidden="true" />,
    error: <FiXCircle className="text-sunset shrink-0 mt-0.5" aria-hidden="true" />,
    info: <FiInfo className="text-sand shrink-0 mt-0.5" aria-hidden="true" />,
  }

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="fixed top-20 right-4 z-50 space-y-2 max-w-sm"
      >
        {toasts.map(toast => (
          <div
            key={toast.id}
            className="card p-4 flex items-start gap-3 border-sunset/50 shadow-glow"
          >
            {icons[toast.type]}
            <p className="flex-1 text-sm text-sand">{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-sand-muted hover:text-sand transition-colors"
            >
              <FiX aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used within ToastProvider')
  return ctx
}
