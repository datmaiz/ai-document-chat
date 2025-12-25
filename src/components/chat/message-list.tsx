import { useEffect, useRef } from 'react'

import MessageBubble from './message-bubble'
import type { Message } from './types'

type MessageListProps = {
  messages: Array<Message>
  isLoading: boolean
}

export default function MessageList({ messages, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  return (
    <div ref={messagesEndRef} className="flex-1 overflow-y-auto bg-white">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {messages.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white font-medium">
                AI
              </div>
            </div>
            <div className="text-gray-900 text-xl font-medium mb-3">
              Welcome to AI Document Q&A
            </div>
            <div className="text-gray-600 text-lg max-w-md mx-auto leading-relaxed">
              Upload your documents and start asking questions to get
              intelligent, contextual answers.
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))
        )}

        {/* Loading indicator */}
        {isLoading && (
          <div className="group mr-12 mb-8">
            <div className="flex space-x-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-sm font-medium text-white">
                  AI
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    AI Assistant
                  </span>
                </div>
                <div className="flex space-x-2 items-center">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse delay-75"></div>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse delay-150"></div>
                  <span className="text-sm text-gray-500 ml-2">
                    Thinking...
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* <div ref={messagesEndRef} /> */}
      </div>
    </div>
  )
}
