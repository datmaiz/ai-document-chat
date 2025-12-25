export type Message = {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
}

export type ChatSession = {
  id: string
  title: string
  messages: Array<Message>
  createdAt: Date
  updatedAt: Date
}

export type ChatState = {
  messages: Array<Message>
  isLoading: boolean
  currentInput: string
}

export type Document = {
  id: string
  name: string
  size: number
  type: string
  uploadedAt: Date
}
