import React, { useState, useRef, useEffect } from 'react'
import { useChat } from '../context/ChatContext.jsx'
import { Send, Paperclip, Mic } from 'lucide-react'

const ChatInput = () => {
  const [message, setMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const textareaRef = useRef(null)
  const { sendMessage, isLoading, currentChat } = useChat()

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [message])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim() || isLoading) return

    const trimmedMessage = message.trim()
    setMessage('')
    setIsTyping(false)
    
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }

    await sendMessage(trimmedMessage)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleInputChange = (e) => {
    setMessage(e.target.value)
    setIsTyping(e.target.value.length > 0)
  }

  const handleFileUpload = () => {
    // TODO: Implement file upload functionality
    console.log('File upload not implemented yet')
  }

  const handleVoiceInput = () => {
    // TODO: Implement voice input functionality
    console.log('Voice input not implemented yet')
  }

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        {/* File Upload Button */}
        <button
          type="button"
          onClick={handleFileUpload}
          className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          title="Attach file"
        >
          <Paperclip className="w-5 h-5" />
        </button>

        {/* Voice Input Button */}
        <button
          type="button"
          onClick={handleVoiceInput}
          className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          title="Voice input"
        >
          <Mic className="w-5 h-5" />
        </button>

        {/* Message Input */}
        <div className="flex items-end flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder={currentChat ? "Type your message..." : "Start a new chat..."}
            className="w-full resize-none border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 pr-12 focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
            rows="1"
            maxLength="4000"
            disabled={isLoading}
          />
          
          {/* Character Count */}
          {isTyping && (
            <div className="absolute bottom-2 right-3 text-xs text-gray-400">
              {message.length}/4000
            </div>
          )}
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={!message.trim() || isLoading}
          className={`
            p-3 rounded-lg transition-all duration-200 flex items-center justify-center
            ${message.trim() && !isLoading
              ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-sm hover:shadow-md'
              : 'bg-gray-200 dark:bg-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed'
            }
          `}
          title="Send message (Enter)"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

      {/* Help Text */}
      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
        Press Enter to send, Shift+Enter for new line
      </div>
    </div>
  )
}

export default ChatInput
