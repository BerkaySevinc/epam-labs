import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Column } from './Column'

describe('Column', () => {
  describe('header rendering', () => {
    it('should display the column name and task count in "Name (N)" format', () => {
      render(<Column id="todo" name="To Do" taskCount={0} />)
      expect(screen.getByRole('heading', { name: 'To Do (0)' })).toBeInTheDocument()
    })

    it('should update the task count display when taskCount changes', () => {
      render(<Column id="in-progress" name="In Progress" taskCount={3} />)
      expect(screen.getByRole('heading', { name: 'In Progress (3)' })).toBeInTheDocument()
    })

    it('should render as an accessible section with the column name as label', () => {
      render(<Column id="done" name="Done" taskCount={0} />)
      expect(screen.getByRole('region', { name: 'Done' })).toBeInTheDocument()
    })
  })

  describe('column name editability — AC-04', () => {
    it('should not show an input when the column header is clicked', async () => {
      const user = userEvent.setup()
      render(<Column id="todo" name="To Do" taskCount={0} />)
      await user.click(screen.getByRole('heading', { name: 'To Do (0)' }))
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    })

    it('should not show an input when the column header is double-clicked', async () => {
      const user = userEvent.setup()
      render(<Column id="todo" name="To Do" taskCount={0} />)
      await user.dblClick(screen.getByRole('heading', { name: 'To Do (0)' }))
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    })

    it('should keep the column name unchanged after interaction', async () => {
      const user = userEvent.setup()
      render(<Column id="todo" name="To Do" taskCount={0} />)
      await user.dblClick(screen.getByRole('heading', { name: 'To Do (0)' }))
      expect(screen.getByRole('heading', { name: 'To Do (0)' })).toBeInTheDocument()
    })
  })
})
