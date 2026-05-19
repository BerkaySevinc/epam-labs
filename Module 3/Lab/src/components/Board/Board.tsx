import { Column } from '../Column/Column'
import type { Board as BoardType } from '../../types'
import styles from './Board.module.css'

interface BoardProps {
  board: BoardType
}

export function Board({ board }: BoardProps) {
  return (
    <main className={styles.board} aria-label={board.name}>
      {board.columns.map((column) => (
        <Column
          key={column.id}
          id={column.id}
          name={column.name}
          taskCount={column.taskIds.length}
        />
      ))}
    </main>
  )
}
