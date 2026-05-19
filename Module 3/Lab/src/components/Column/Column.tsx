import styles from './Column.module.css'

interface ColumnProps {
  id: string
  name: string
  taskCount: number
}

export function Column({ id, name, taskCount }: ColumnProps) {
  return (
    <section className={styles.column} aria-label={name} data-column-id={id}>
      <div className={styles.accentBar} />
      <header className={styles.header}>
        <h2 className={styles.title}>
          {name} ({taskCount})
        </h2>
      </header>
      <div className={styles.taskList} />
    </section>
  )
}
