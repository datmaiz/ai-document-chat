import { Trash2Icon } from 'lucide-react'
import { useState } from 'react'

import type { ChatSession, Document } from './types'
import { Button } from '@/components/ui/button'

type ChatSidebarProps = {
  chatSessions: Array<ChatSession>
  currentSessionId: string | null
  documents: Array<Document>
  onNewChat: () => void
  onSelectChat: (sessionId: string) => void
  onDeleteChat: (sessionId: string) => void
  onUploadDocument: (file: File) => void
  onDeleteDocument: (docId: string) => void
  isOpen: boolean
  onToggle: () => void
}

export default function ChatSidebar({
  chatSessions,
  currentSessionId,
  documents,
  onNewChat,
  onSelectChat,
  onDeleteChat,
  onUploadDocument,
  onDeleteDocument,
  isOpen,
  onToggle,
}: ChatSidebarProps) {
  const [dragOver, setDragOver] = useState(false)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      onUploadDocument(file)
      event.target.value = ''
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      onUploadDocument(files[0])
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getSessionTitle = (session: ChatSession): string => {
    if (session.title) return session.title
    const firstMessage = session.messages.find((m) => m.role === 'user')
    return firstMessage ? firstMessage.content.slice(0, 30) + '...' : 'New Chat'
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed lg:relative top-0 left-0 h-full w-80 bg-gray-900 text-white 
        transform transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col
      `}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Chats</h2>
            <button
              onClick={onToggle}
              className="lg:hidden p-2 cursor-pointer hover:bg-gray-800 rounded-lg"
            >
              ✕
            </button>
          </div>
          <Button
            onClick={onNewChat}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            + New Chat
          </Button>
        </div>

        {/* Upload Section */}
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-sm font-medium mb-3 text-gray-300">Documents</h3>

          {/* Upload Area */}
          <div
            className={`
              border-2 border-dashed rounded-lg p-4 text-center transition-colors
              ${
                dragOver
                  ? 'border-emerald-500 bg-emerald-500/10'
                  : 'border-gray-600 hover:border-gray-500'
              }
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileUpload}
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer block text-sm text-gray-400 hover:text-white"
            >
              📄 Drop files here or click to upload
              <div className="text-xs mt-1">PDF, DOC, DOCX, TXT</div>
            </label>
          </div>

          {/* Documents List */}
          {documents.length > 0 && (
            <div className="mt-3 max-h-32 overflow-y-auto">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-2 hover:bg-gray-800 rounded text-sm"
                >
                  <div className="flex-1 min-w-0">
                    <div className="truncate text-gray-300">{doc.name}</div>
                    <div className="text-xs text-gray-500">
                      {formatFileSize(doc.size)}
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteDocument(doc.id)}
                    className="text-red-400 p-2 cursor-pointer hover:text-red-300 ml-2"
                  >
                    <Trash2Icon size={15} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-medium mb-3 text-gray-300">
            Recent Chats
          </h3>
          <div className="space-y-2">
            {chatSessions.map((session) => (
              <div
                key={session.id}
                className={`
                  group p-3 rounded-lg cursor-pointer transition-colors relative
                  ${
                    currentSessionId === session.id
                      ? 'bg-emerald-600 text-white'
                      : 'hover:bg-gray-800 text-gray-300'
                  }
                `}
                onClick={() => onSelectChat(session.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">
                      {getSessionTitle(session)}
                    </div>
                    <div className="text-xs opacity-75 mt-1">
                      {session.messages.length} messages
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteChat(session.id)
                    }}
                    className="opacity-0 cursor-pointer group-hover:opacity-100 p-1 duration-200 hover:text-red-600 rounded"
                  >
                    <Trash2Icon size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {chatSessions.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              <div className="text-4xl mb-2">💬</div>
              <div className="text-sm">No chats yet</div>
              <div className="text-xs">Start a new conversation</div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
