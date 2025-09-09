import React, { createContext, useContext, useState, useCallback } from 'react'
import { OpenAI } from 'openai'
import { GoogleGenAI } from "@google/genai";


const ChatContext = createContext()

export const useChat = () => {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider')
  }
  return context
}

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState([])
  const [currentChatId, setCurrentChatId] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedModel, setSelectedModel] = useState('gemini') // 'openai' or 'gemini'

  // Initialize AI clients (you'll need to add your API keys)
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-api-key',
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    dangerouslyAllowBrowser: true
  })

  const genAI = new GoogleGenAI({
    apiKey: import.meta.env.VITE_GEMINI_API_KEY || 'your-gemini-api-key',
  });

  // Create new chat
  const createNewChat = useCallback(() => {
    const newChat = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString(),
      model: selectedModel
    }
    
    setChats(prev => [newChat, ...prev])
    setCurrentChatId(newChat.id)
    return newChat.id
  }, [selectedModel])

  // Add message to current chat
  const addMessage = useCallback((content, role, chatId = currentChatId) => {
    if (!chatId) return

    const message = {
      id: Date.now().toString(),
      content,
      role,
      timestamp: new Date().toISOString()
    }

    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { ...chat, messages: [...chat.messages, message] }
        : chat
    ))
  }, [currentChatId])

  // Update chat title
  const updateChatTitle = useCallback((chatId, title) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { ...chat, title }
        : chat
    ))
  }, [])

  // Delete chat
  const deleteChat = useCallback((chatId) => {
    setChats(prev => prev.filter(chat => chat.id !== chatId))
    if (currentChatId === chatId) {
      setCurrentChatId(chats.length > 1 ? chats[1].id : null)
    }
  }, [currentChatId, chats])

  // Send message and get AI response
  const sendMessage = useCallback(async (content) => {
    if (!currentChatId) {
      createNewChat()
    }

    const chatId = currentChatId || chats[0]?.id
    if (!chatId) return

    // Add user message
    addMessage(content, 'user', chatId)

    // Update chat title if it's the first message
    if (chats.find(chat => chat.id === chatId)?.messages.length === 0) {
      updateChatTitle(chatId, content.slice(0, 30) + (content.length > 30 ? '...' : ''))
    }

    setIsLoading(true)

    try {
      // let response
      
      // if (selectedModel === 'openai') {
      //   response = await openai.chat.completions.create({
      //     model: 'gemini-2.0-flash',
      //     messages: [
      //       ...chats.find(chat => chat.id === chatId)?.messages.map(msg => ({
      //         role: msg.role,
      //         content: msg.content
      //       })) || [],
      //       { role: 'user', content }
      //     ],
      //   })
      if (selectedModel === 'openai') {
        const tools = [
          {
            googleSearch: {
            }
          },
        ];
        const config = {
          thinkingConfig: {
            thinkingBudget: -1,
          },
          tools,
        };
        const response = await genAI.models.generateContent({
          history: chats.find(chat => chat.id === chatId)?.messages.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: msg.content
          })) || [],
          model: "gemini-2.5-flash",
          config,
          contents: content,
        });
        
        const aiResponse = response.text
        addMessage(aiResponse, 'assistant', chatId);
        
      } else if (selectedModel === 'gemini') {

        const tools = [
          {
            googleSearch: {
            }
          },
        ];
        const config = {
          thinkingConfig: {
            thinkingBudget: -1,
          },
          tools,
        };
        const response = await genAI.models.generateContent({
          history: chats.find(chat => chat.id === chatId)?.messages.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: msg.content
          })) || [],
          model: "gemini-2.5-flash",
          config,
          contents: content,
        });
        
        const aiResponse = response.text
        addMessage(aiResponse, 'assistant', chatId)
      }
    } catch (error) {
      console.error('Error getting AI response:', error)
      addMessage(`Sorry, I encountered an error. Please try again. ${chatId,error}`, 'assistant', chatId)
    } finally {
      setIsLoading(false)
    }
  }, [currentChatId, chats, selectedModel, addMessage, updateChatTitle, createNewChat])

  // Get current chat
  const currentChat = chats.find(chat => chat.id === currentChatId)

  const value = {
    chats,
    currentChat,
    currentChatId,
    isLoading,
    selectedModel,
    setCurrentChatId,
    setSelectedModel,
    createNewChat,
    addMessage,
    updateChatTitle,
    deleteChat,
    sendMessage
  }

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  )
}
