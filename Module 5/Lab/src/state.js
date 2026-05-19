export const PRIORITIES = ['none', 'low', 'medium', 'high'];
export const PROJECT_COLORS = [
  '#a78bfa', '#60a5fa', '#34d399', '#f87171',
  '#fb923c', '#facc15', '#f472b6', '#94a3b8',
];

export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function isOverdue(task) {
  if (task.completed || !task.dueDate) return false;
  const due = new Date(task.dueDate);
  due.setHours(23, 59, 59, 999);
  return due < new Date();
}

export function getTaskStatus(task) {
  if (task.completed) return 'completed';
  if (isOverdue(task)) return 'overdue';
  return 'active';
}

export function validateTask({ title, dueDate, priority }) {
  if (!title || !title.trim()) throw new Error('Title is required.');
  if (dueDate && isNaN(Date.parse(dueDate))) throw new Error('Invalid due date.');
  if (priority && !PRIORITIES.includes(priority)) throw new Error('Invalid priority.');
}

export function createTask({ title, description = '', dueDate = null, priority = 'none', projectId = null }) {
  validateTask({ title, dueDate, priority });
  const now = new Date().toISOString();
  return {
    id: generateId(),
    title: title.trim(),
    description: description.trim(),
    dueDate: dueDate || null,
    priority,
    projectId: projectId || null,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}

export function updateTask(task, patch) {
  const updated = { ...task, ...patch, updatedAt: new Date().toISOString() };
  validateTask(updated);
  return updated;
}

export function createProject({ name, color = null }) {
  if (!name || !name.trim()) throw new Error('Project name is required.');
  return {
    id: generateId(),
    name: name.trim(),
    color: color || PROJECT_COLORS[0],
    createdAt: new Date().toISOString(),
  };
}

export function defaultFilterState() {
  return { status: 'all', projectId: null, searchQuery: '', sortOrder: 'date' };
}

export function applyFilters(tasks, filter) {
  let result = tasks.slice();

  if (filter.projectId) {
    result = result.filter(t => t.projectId === filter.projectId);
  }

  if (filter.status !== 'all') {
    result = result.filter(t => getTaskStatus(t) === filter.status);
  }

  if (filter.searchQuery.trim()) {
    const q = filter.searchQuery.trim().toLowerCase();
    result = result.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
    );
  }

  const priorityOrder = { high: 0, medium: 1, low: 2, none: 3 };
  result.sort((a, b) => {
    if (filter.sortOrder === 'title') return a.title.localeCompare(b.title);
    if (filter.sortOrder === 'priority') {
      return (priorityOrder[a.priority] ?? 3) - (priorityOrder[b.priority] ?? 3);
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return result;
}
