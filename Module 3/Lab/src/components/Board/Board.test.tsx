import { render, screen } from '@testing-library/react'
import { Board } from './Board'
import type { Board as BoardType } from '../../types'

const makeBoard = (overrides?: Partial<BoardType>): BoardType => ({
  id: 'board-1',
  name: 'Test Board',
  createdAt: '2026-05-18T00:00:00.000Z',
  columns: [
    { id: 'todo', name: 'To Do', taskIds: [] },
    { id: 'in-progress', name: 'In Progress', taskIds: [] },
    { id: 'done', name: 'Done', taskIds: [] },
  ],
  tasks: {},
  ...overrides,
})

describe('Board', () => {
  describe('column layout — AC-01', () => {
    it('should render exactly three columns', () => {
      render(<Board board={makeBoard()} />)
      expect(screen.getAllByRole('region')).toHaveLength(3)
    })

    it('should render columns in To Do → In Progress → Done order', () => {
      render(<Board board={makeBoard()} />)
      const headings = screen.getAllByRole('heading')
      expect(headings[0]).toHaveTextContent('To Do (0)')
      expect(headings[1]).toHaveTextContent('In Progress (0)')
      expect(headings[2]).toHaveTextContent('Done (0)')
    })

    it('should label columns with the exact names from the spec', () => {
      render(<Board board={makeBoard()} />)
      expect(screen.getByRole('region', { name: 'To Do' })).toBeInTheDocument()
      expect(screen.getByRole('region', { name: 'In Progress' })).toBeInTheDocument()
      expect(screen.getByRole('region', { name: 'Done' })).toBeInTheDocument()
    })
  })

  describe('task count display — AC-02', () => {
    it('should show "(0)" for all columns when the board has no tasks', () => {
      render(<Board board={makeBoard()} />)
      const headings = screen.getAllByRole('heading')
      headings.forEach((h) => expect(h.textContent).toMatch(/\(0\)$/))
    })

    it('should reflect the correct task count per column', () => {
      const board = makeBoard({
        columns: [
          { id: 'todo', name: 'To Do', taskIds: ['t1', 't2'] },
          { id: 'in-progress', name: 'In Progress', taskIds: ['t3'] },
          { id: 'done', name: 'Done', taskIds: [] },
        ],
        tasks: {
          t1: { id: 't1', title: 'Task 1', description: '', priority: null },
          t2: { id: 't2', title: 'Task 2', description: '', priority: null },
          t3: { id: 't3', title: 'Task 3', description: '', priority: null },
        },
      })
      render(<Board board={board} />)
      expect(screen.getByRole('heading', { name: 'To Do (2)' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: 'In Progress (1)' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { name: 'Done (0)' })).toBeInTheDocument()
    })
  })
})
