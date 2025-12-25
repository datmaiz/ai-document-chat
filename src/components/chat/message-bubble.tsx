import type { Message } from './types'

type MessageBubbleProps = {
  message: Message
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div
      className={`group max-w-[80%] flex ${isUser ? 'justify-self-end' : ''} mb-8`}
    >
      <div className="flex space-x-4">
        {/* Avatar */}
        <div className={`flex-shrink-0 ${isUser ? 'order-2' : ''}`}>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              isUser ? 'bg-purple-600 text-white' : 'bg-emerald-600 text-white'
            }`}
          >
            {isUser ? 'U' : 'AI'}
          </div>
        </div>

        {/* Message Content */}
        <div className={`flex-1 min-w-0`}>
          <div className={`mb-2 ${isUser ? 'text-right mr-4' : ''}`}>
            <span className={`text-sm font-medium text-gray-700`}>
              {isUser ? 'You' : 'AI Assistant'}
            </span>
          </div>
          <div
            className={`prose prose-sm max-w-none text-gray-900 leading-relaxed`}
          >
            <div className="whitespace-pre-wrap break-words">
              {message.content}
            </div>
          </div>
          <div className="text-xs text-gray-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
            {message.timestamp.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  )
}
