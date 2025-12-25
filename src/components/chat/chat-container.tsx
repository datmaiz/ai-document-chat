import { useEffect, useState } from 'react'
import { MenuIcon } from 'lucide-react'

import ChatSidebar from './chat-sidebar'
import MessageInput from './message-input'
import MessageList from './message-list'
import type { ChatSession, Document, Message } from './types'

export default function ChatContainer() {
  // Session management
  const [chatSessions, setChatSessions] = useState<Array<ChatSession>>([])
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)
  const [documents, setDocuments] = useState<Array<Document>>([])

  // UI state
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Get current session
  const currentSession = chatSessions.find(
    (session) => session.id === currentSessionId,
  )
  const messages = currentSession?.messages || []

  // Initialize with a default session on mount
  useEffect(() => {
    if (chatSessions.length === 0) {
      createNewChat()
    }
  }, [])

  // Mock AI response function
  const generateAIResponse = async (userMessage: string): Promise<string> => {
    // Simulate API delay
    await new Promise((resolve) =>
      setTimeout(resolve, 1000 + Math.random() * 2000),
    )

    // Mock responses based on content and uploaded documents
    const hasDocuments = documents.length > 0
    const responses = hasDocuments
      ? [
          `Based on your uploaded documents, I found relevant information about "${userMessage}". Here's what I discovered...`,
          `After analyzing your documents, I can provide insights about "${userMessage}". The content shows...`,
          `From the ${documents.length} document(s) you've uploaded, here's what I found regarding "${userMessage}"...`,
          `Your documents contain valuable information about "${userMessage}". Let me explain what I found...`,
        ]
      : [
          `I understand you're asking about "${userMessage}". To provide more accurate answers, consider uploading relevant documents.`,
          `That's an interesting question about "${userMessage}". Upload some documents and I'll be able to give you more specific insights.`,
          `I'd be happy to help with "${userMessage}". For the best results, try uploading relevant documents first.`,
          `Great question about "${userMessage}". Once you upload documents, I can provide more detailed, context-specific answers.`,
        ]

    return responses[Math.floor(Math.random() * responses.length)]
  }

  const createNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: '',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    setChatSessions((prev) => [newSession, ...prev])
    setCurrentSessionId(newSession.id)
  }

  const selectChat = (sessionId: string) => {
    setCurrentSessionId(sessionId)
    setSidebarOpen(false) // Close sidebar on mobile when selecting chat
  }

  const deleteChat = (sessionId: string) => {
    setChatSessions((prev) =>
      prev.filter((session) => session.id !== sessionId),
    )

    // If deleted chat was current, select first available or create new
    if (currentSessionId === sessionId) {
      const remainingSessions = chatSessions.filter(
        (session) => session.id !== sessionId,
      )
      if (remainingSessions.length > 0) {
        setCurrentSessionId(remainingSessions[0].id)
      } else {
        createNewChat()
      }
    }
  }

  const updateSessionTitle = (sessionId: string, firstUserMessage: string) => {
    setChatSessions((prev) =>
      prev.map((session) => {
        if (session.id === sessionId && !session.title) {
          return {
            ...session,
            title:
              firstUserMessage.slice(0, 50) +
              (firstUserMessage.length > 50 ? '...' : ''),
            updatedAt: new Date(),
          }
        }
        return session
      }),
    )
  }

  const handleSendMessage = async (content: string) => {
    if (!currentSessionId) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
    }

    // Update session with new message
    setChatSessions((prev) =>
      prev.map((session) => {
        if (session.id === currentSessionId) {
          const updatedMessages = [...session.messages, userMessage]

          // Set title from first user message
          if (session.messages.length === 0) {
            updateSessionTitle(session.id, content)
          }

          return {
            ...session,
            messages: updatedMessages,
            updatedAt: new Date(),
          }
        }
        return session
      }),
    )

    setIsLoading(true)

    try {
      // Generate AI response
      const aiResponse = await generateAIResponse(content)

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        role: 'assistant',
        timestamp: new Date(),
      }

      // Add AI response to session
      setChatSessions((prev) =>
        prev.map((session) => {
          if (session.id === currentSessionId) {
            return {
              ...session,
              messages: [...session.messages, aiMessage],
              updatedAt: new Date(),
            }
          }
          return session
        }),
      )
    } catch (error) {
      console.error('Error generating AI response:', error)

      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content:
          'Sorry, I encountered an error while processing your question. Please try again.',
        role: 'assistant',
        timestamp: new Date(),
      }

      setChatSessions((prev) =>
        prev.map((session) => {
          if (session.id === currentSessionId) {
            return {
              ...session,
              messages: [...session.messages, errorMessage],
              updatedAt: new Date(),
            }
          }
          return session
        }),
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleUploadDocument = (file: File) => {
    const newDocument: Document = {
      id: Date.now().toString(),
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date(),
    }

    setDocuments((prev) => [...prev, newDocument])

    // You could add actual file upload logic here
    console.log('Document uploaded:', newDocument)
  }

  const handleDeleteDocument = (docId: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== docId))
  }

  return (
    <div className="flex h-full bg-white">
      {/* Sidebar */}
      <ChatSidebar
        chatSessions={chatSessions}
        currentSessionId={currentSessionId}
        documents={documents}
        onNewChat={createNewChat}
        onSelectChat={selectChat}
        onDeleteChat={deleteChat}
        onUploadDocument={handleUploadDocument}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        onDeleteDocument={handleDeleteDocument}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header with sidebar toggle */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 cursor-pointer hover:bg-gray-100 rounded-lg"
          >
            <MenuIcon />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">
            AI Document Q&A
          </h1>
          <div className="w-10"></div> {/* Spacer for centering */}
        </div>

        {/* Messages */}
        <MessageList messages={messages} isLoading={isLoading} />

        {/* Input */}
        <MessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  )
}
