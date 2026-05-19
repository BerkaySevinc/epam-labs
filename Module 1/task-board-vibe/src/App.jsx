import { useEffect, useMemo, useRef, useState } from 'react';

const STORAGE_TASKS = 'taskboard-tasks';
const STORAGE_THEME = 'taskboard-theme';

const columns = [
  { id: 'todo', title: 'To do' },
  { id: 'inprogress', title: 'In progress' },
  { id: 'done', title: 'Done' },
];

function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_THEME);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function createEmptyTask(status) {
  return {
    id: crypto.randomUUID(),
    title: '',
    description: '',
    priority: 'low',
    status,
    dueDate: '',
  };
}

function formatDueDate(dateString) {
  if (!dateString) return 'No due date';
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function escapeText(value) {
  return value || '';
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [theme, setTheme] = useState('dark');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState(null);
  const [modalStatus, setModalStatus] = useState('todo');
  const [dragTaskId, setDragTaskId] = useState(null);
  const [confirmTaskId, setConfirmTaskId] = useState(null);
  const [formState, setFormState] = useState(createEmptyTask('todo'));
  const titleInputRef = useRef(null);

  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_TASKS);
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch {
        setTasks([]);
      }
    }
    setTheme(getInitialTheme());
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_TASKS, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME, theme);
  }, [theme]);

  useEffect(() => {
    function handleKeyDown(event) {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (!event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'n') {
        if (activeTag !== 'input' && activeTag !== 'textarea' && activeTag !== 'select') {
          event.preventDefault();
          openTaskModal('todo');
        }
      }
      if (event.key === 'Escape') {
        if (isModalOpen) closeTaskModal();
        if (isConfirmOpen) closeConfirmModal();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, isConfirmOpen]);

  const groupedTasks = useMemo(
    () => ({
      todo: tasks.filter((task) => task.status === 'todo'),
      inprogress: tasks.filter((task) => task.status === 'inprogress'),
      done: tasks.filter((task) => task.status === 'done'),
    }),
    [tasks]
  );

  const openTaskModal = (status, task = null) => {
    setCurrentTask(task);
    setModalStatus(status);
    setFormState(task ?? createEmptyTask(status));
    setIsModalOpen(true);
    requestAnimationFrame(() => titleInputRef.current?.focus());
  };

  const closeTaskModal = () => {
    setCurrentTask(null);
    setIsModalOpen(false);
    setFormState(createEmptyTask(modalStatus));
  };

  const openConfirmModal = (taskId) => {
    setConfirmTaskId(taskId);
    setIsConfirmOpen(true);
  };

  const closeConfirmModal = () => {
    setConfirmTaskId(null);
    setIsConfirmOpen(false);
  };

  const handleThemeToggle = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const trimmedTitle = formState.title.trim();
    if (!trimmedTitle) return;

    if (currentTask) {
      setTasks((prev) =>
        prev.map((task) =>
          task.id === currentTask.id ? { ...task, ...formState } : task
        )
      );
    } else {
      setTasks((prev) => [{ ...formState, id: crypto.randomUUID() }, ...prev]);
    }

    closeTaskModal();
  };

  const handleTaskAction = (task, action) => {
    if (action === 'edit') openTaskModal(task.status, task);
    if (action === 'delete') openConfirmModal(task.id);
  };

  const handleDeleteConfirmed = () => {
    if (!confirmTaskId) return;
    setTasks((prev) => prev.filter((task) => task.id !== confirmTaskId));
    closeConfirmModal();
  };

  const handleDrop = (event, status) => {
    event.preventDefault();
    if (!dragTaskId) return;
    setTasks((prev) =>
      prev.map((task) =>
        task.id === dragTaskId ? { ...task, status } : task
      )
    );
    setDragTaskId(null);
  };

  const handleDragStart = (event, taskId) => {
    setDragTaskId(taskId);
    event.dataTransfer?.setData('text/plain', taskId);
    event.dataTransfer?.setDragImage(event.currentTarget, 20, 20);
  };

  const summaryCounts = useMemo(
    () => ({
      todo: groupedTasks.todo.length,
      inprogress: groupedTasks.inprogress.length,
      done: groupedTasks.done.length,
    }),
    [groupedTasks]
  );

  return (
    <div className="app">
      <div className="ambient-bg" aria-hidden="true">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
        <div className="blob blob-4" />
      </div>

      <header className="header">
        <div className="header-logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4 7.5V4a1 1 0 0 1 1-1h3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 16.5V20a1 1 0 0 1-1 1h-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 4.5V8a1 1 0 0 1-1 1h-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 16.5V13a1 1 0 0 1 1-1h3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Task Board</span>
        </div>

        <div className="header-actions">
          <button className="btn-new-task" type="button" onClick={() => openTaskModal('todo')}>
            <span className="btn-new-task-icon">+</span>
            <span>New Task</span>
            <span className="kbd-hint">N</span>
          </button>

          <button className="btn-icon" type="button" onClick={handleThemeToggle} aria-label="Toggle theme">
            <span className="theme-icon-wrap">
              <span className={`theme-icon ${theme === 'dark' ? 'hidden' : 'visible'}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 2V4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M12 20V22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="m4.93 4.93 1.41 1.41" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="m17.66 17.66 1.41 1.41" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M2 12H4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M20 12h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="m4.93 19.07 1.41-1.41" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="m17.66 6.34 1.41-1.41" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              <span className={`theme-icon ${theme === 'dark' ? 'visible' : 'hidden'}`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
          </button>
        </div>
      </header>

      <main className="board-container">
        <section className="board" id="board">
          {columns.map((column) => (
            <article
              key={column.id}
              className="column"
              data-id={column.id}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => handleDrop(event, column.id)}
            >
              <div className="column-header">
                <div className="column-title-group">
                  <span className="column-dot" />
                  <div>
                    <p className="column-title">{column.title}</p>
                    <p className="column-count">{summaryCounts[column.id]}</p>
                  </div>
                </div>
                <button className="btn-add-col" type="button" onClick={() => openTaskModal(column.id)}>
                  +
                </button>
              </div>

              <div className="column-divider" />
              <div className="task-list">
                {groupedTasks[column.id].length === 0 ? (
                  <div className="task-list-empty">Drop tasks here</div>
                ) : (
                  groupedTasks[column.id].map((task) => (
                    <article
                      key={task.id}
                      className="task-card"
                      draggable
                      onDragStart={(event) => handleDragStart(event, task.id)}
                      onDragEnd={() => setDragTaskId(null)}
                    >
                      <div className="task-card-top">
                        <span className={`priority-badge ${task.priority}`} />
                        <h3 className="task-title">{escapeText(task.title)}</h3>
                        <div className="task-actions">
                          <button className="task-action-btn" type="button" onClick={() => handleTaskAction(task, 'edit')} aria-label="Edit task">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M16 3 21 8l-9 9H7v-5L16 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                          <button className="task-action-btn delete" type="button" onClick={() => handleTaskAction(task, 'delete')} aria-label="Delete task">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M3 6h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                              <path d="M8 6v12c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                              <path d="M10 11v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                              <path d="M14 11v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                              <path d="M9 6V4h6v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <p className="task-description">{escapeText(task.description) || 'No description yet.'}</p>
                      <div className="task-footer">
                        <span className="task-date">{formatDueDate(task.dueDate)}</span>
                        <span className={`priority-pill ${task.priority}`}>{task.priority}</span>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </article>
          ))}
        </section>
      </main>

      {isModalOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal">
            <div className="modal-header">
              <h2 className="modal-title" id="modal-title">{currentTask ? 'Edit task' : 'Add task'}</h2>
              <button className="modal-close btn-icon" type="button" onClick={closeTaskModal} aria-label="Close modal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M6 6 18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <form id="task-form" onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="task-title">Title</label>
                  <input
                    className="form-input"
                    id="task-title"
                    name="title"
                    type="text"
                    required
                    maxLength="80"
                    autoComplete="off"
                    value={formState.title}
                    ref={titleInputRef}
                    onChange={(event) => setFormState({ ...formState, title: event.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="task-description">Description</label>
                  <textarea
                    className="form-textarea"
                    id="task-description"
                    name="description"
                    rows="4"
                    maxLength="220"
                    value={formState.description}
                    onChange={(event) => setFormState({ ...formState, description: event.target.value })}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="task-priority">Priority</label>
                    <div className="form-select-wrap">
                      <select
                        className="form-select"
                        id="task-priority"
                        name="priority"
                        value={formState.priority}
                        onChange={(event) => setFormState({ ...formState, priority: event.target.value })}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="task-status">Status</label>
                    <div className="form-select-wrap">
                      <select
                        className="form-select"
                        id="task-status"
                        name="status"
                        value={formState.status}
                        onChange={(event) => setFormState({ ...formState, status: event.target.value })}
                      >
                        <option value="todo">To do</option>
                        <option value="inprogress">In progress</option>
                        <option value="done">Done</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="task-date">Due date</label>
                  <input
                    className="form-input"
                    id="task-date"
                    name="dueDate"
                    type="date"
                    value={formState.dueDate}
                    onChange={(event) => setFormState({ ...formState, dueDate: event.target.value })}
                  />
                </div>
                <div className="modal-footer">
                  <button className="btn-cancel" type="button" onClick={closeTaskModal}>Cancel</button>
                  <button className="btn-save" type="submit">Save task</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {isConfirmOpen && (
        <div className="modal-overlay" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title">
          <div className="modal confirm-modal">
            <div className="modal-header">
              <h2 className="modal-title" id="confirm-title">Delete task</h2>
              <button className="modal-close btn-icon" type="button" onClick={closeConfirmModal} aria-label="Close modal">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M6 6 18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <p className="confirm-msg">
                Are you sure you want to delete{' '}
                <strong>{tasks.find((task) => task.id === confirmTaskId)?.title || 'this task'}</strong>?
                This action cannot be undone.
              </p>
              <div className="modal-footer">
                <button className="btn-cancel" type="button" onClick={closeConfirmModal}>Cancel</button>
                <button className="btn-delete" type="button" onClick={handleDeleteConfirmed}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
