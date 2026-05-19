export type Priority = 'high' | 'medium' | 'low'

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority | null
}

export interface Column {
  id: string
  name: string
  taskIds: string[]
}

export interface Board {
  id: string
  name: string
  // Added now — cheaper than retrofitting in EPIC-02 when board sorting is introduced
  createdAt: string
  columns: Column[]
  tasks: Record<string, Task>
}

export type UserSettings = {
  theme: 'light' | 'dark'
}
