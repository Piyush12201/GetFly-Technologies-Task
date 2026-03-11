import { useEffect } from 'react'

const Toast = ({ message, visible, onClose }) => {
  useEffect(() => {
    if (!visible) {
      return undefined
    }

    const timeoutId = setTimeout(() => {
      onClose()
    }, 2500)

    return () => clearTimeout(timeoutId)
  }, [visible, onClose])

  if (!visible) {
    return null
  }

  return (
    <div className="fixed bottom-5 right-4 z-50 rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-xl">
      {message}
    </div>
  )
}

export default Toast
