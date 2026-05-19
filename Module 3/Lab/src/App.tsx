import { Board } from './components/Board/Board'
import type { Board as BoardType } from './types'
import './index.css'

const DEFAULT_BOARD: BoardType = {
  id: 'default',
  name: 'My Board',
  createdAt: new Date().toISOString(),
  columns: [
    { id: 'todo', name: 'To Do', taskIds: [] },
    { id: 'in-progress', name: 'In Progress', taskIds: [] },
    { id: 'done', name: 'Done', taskIds: [] },
  ],
  tasks: {},
}

export function App() {
  return <Board board={DEFAULT_BOARD} />
}
