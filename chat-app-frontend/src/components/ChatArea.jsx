import React, { useState, useRef, useEffect } from 'react'
import { useChat } from '../context/ChatContext.jsx'
import Message from './Message.jsx'
import ChatInput from './ChatInput.jsx'
import { Bot, Sparkles, MessageSquare } from 'lucide-react'

const ChatArea = () => {
  const { currentChat, isLoading, selectedModel } = useChat()
  const messagesEndRef = useRef(null)
  const [showWelcome, setShowWelcome] = useState(true)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [currentChat?.messages])

  useEffect(() => {
    setShowWelcome(!currentChat || currentChat.messages.length === 0)
  }, [currentChat])

  if (!currentChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
            <MessageSquare className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to AI Chat
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start a conversation with AI. Choose between OpenAI and Gemini models to get intelligent responses to your questions.
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-2">
              <Bot className="w-4 h-4" />
              <span>OpenAI GPT</span>
            </div>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <span>Gemini 2.0</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
            {selectedModel === 'openai' ? (
              <Bot className="w-5 h-5 text-white" />
            ) : (
              <Sparkles className="w-5 h-5 text-white" />
            )}
          </div>
          <div>
            <h2 className="font-semibold text-gray-900 dark:text-white">
              {currentChat.title}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {selectedModel === 'openai' ? 'OpenAI GPT' : 'Gemini 2.0'}
            </p>
          </div>
        </div>
        
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {currentChat.messages.length} messages
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-scroll p-4 space-y-4 max-h-[calc(100vh-250px)]">
        {showWelcome && (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Start a conversation
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Ask me anything! I'm here to help with your questions and tasks.
            </p>
          </div>
        )}

        {currentChat.messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="flex items-start space-x-3 animate-fade-in">
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
              {selectedModel === 'openai' ? (
                <Bot className="w-5 h-5 text-white" />
              ) : (
                <Sparkles className="w-5 h-5 text-white" />
              )}
            </div>
            <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <ChatInput />
    </div>
  )
}

export default ChatArea
