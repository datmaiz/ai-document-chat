import { useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

type MessageInputProps = {
  onSendMessage: (content: string) => void
  isLoading: boolean
}

export default function MessageInput({
  onSendMessage,
  isLoading,
}: MessageInputProps) {
  const [input, setInput] = useState('')

  const inputRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim())
      setInput('')
    }

    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="border-t border-gray-200 bg-white p-6">
      <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
        <div className="relative">
          <Textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question about your documents..."
            className=" pr-20 resize-none border-gray-300 focus:border-emerald-500 focus:ring-emerald-500 rounded-xl"
            disabled={isLoading}
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <Button
              type="submit"
              disabled={!input.trim() || isLoading}
              size="sm"
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 rounded-lg"
            >
              {isLoading ? '⏳' : '➤'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
