import { createFileRoute } from '@tanstack/react-router'

import { ChatContainer } from '@/components/chat'

export const Route = createFileRoute('/chat')({
  component: ChatPage,
})

function ChatPage() {
  return (
    <div className="h-dvh">
      <ChatContainer />
    </div>
  )
}
