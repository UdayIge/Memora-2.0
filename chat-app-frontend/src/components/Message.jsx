import React from 'react'
import { User, Bot, Sparkles } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const Message = ({ message }) => {
  const isUser = message.role === 'user'
  const isAssistant = message.role === 'assistant'

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const renderContent = (content) => {
    return (
      <ReactMarkdown
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '')
            return !inline && match ? (
              <SyntaxHighlighter
                style={oneDark}
                language={match[1]}
                Pretag="div"
                className="rounded-lg my-2"
                {...props}
              >
                {String(children).replace(/\n$/, '')}
              </SyntaxHighlighter>
            ) : (
              <code className="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded text-sm font-mono" {...props}>
                {children}
              </code>
            )
          },
          p({ children }) {
            return <p className="mb-3 last:mb-0">{children}</p>
          },
          ul({ children }) {
            return <ul className="list-disc list-inside mb-3 space-y-1">{children}</ul>
          },
          ol({ children }) {
            return <ol className="list-decimal list-inside mb-3 space-y-1">{children}</ol>
          },
          li({ children }) {
            return <li className="text-gray-700 dark:text-gray-300">{children}</li>
          },
          blockquote({ children }) {
            return (
              <blockquote className="border-l-4 border-primary-500 pl-4 italic text-gray-600 dark:text-gray-400 my-3">
                {children}
              </blockquote>
            )
          },
          h1({ children }) {
            return <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{children}</h1>
          },
          h2({ children }) {
            return <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{children}</h2>
          },
          h3({ children }) {
            return <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{children}</h3>
          },
          strong({ children }) {
            return <strong className="font-semibold text-gray-900 dark:text-white">{children}</strong>
          },
          em({ children }) {
            return <em className="italic text-gray-700 dark:text-gray-300">{children}</em>
          },
          a({ href, children }) {
            return (
              <a 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary-600 dark:text-primary-400 hover:underline"
              >
                {children}
              </a>
            )
          }
        }}
        className="prose prose-sm max-w-none dark:prose-invert"
      >
        {content}
      </ReactMarkdown>
    )
  }

  return (
    <div className={`chat-message flex items-start space-x-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}
      
      <div className={`message-bubble flex-1 max-w-3xl ${isUser ? 'order-2' : 'order-1'}`}>
        <div className={`
          rounded-lg p-4 shadow-sm
          ${isUser 
            ? 'bg-primary-500 text-white' 
            : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white'
          }
        `}>
          {renderContent(message.content)}
        </div>
        
        <div className={`text-xs text-gray-500 dark:text-gray-400 mt-2 ${isUser ? 'text-right' : 'text-left'}`}>
          {formatTime(message.timestamp)}
        </div>
      </div>
      
      {isUser && (
        <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center flex-shrink-0 order-1">
          <User className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  )
}

export default Message
