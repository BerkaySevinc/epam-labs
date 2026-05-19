import {
  createTask, updateTask, createProject,
  defaultFilterState, applyFilters, getTaskStatus,
  PROJECT_COLORS,
} from './state.js';
import { load, save, saveTheme } from './storage.js';

// ── App State ──────────────────────────────────────────────
const state = {
  tasks: [],
  projects: [],
  filter: defaultFilterState(),
  preferences: { lastProjectId: null },
};

// ── Helpers ────────────────────────────────────────────────
function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function persist() { save({ tasks: state.tasks, projects: state.projects, preferences: state.preferences }); }

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function projectById(id) { return state.projects.find(p => p.id === id) ?? null; }

function taskCount(projectId) {
  if (!projectId) return state.tasks.filter(t => !t.completed).length;
  return state.tasks.filter(t => t.projectId === projectId && !t.completed).length;
}

// ── Render: Sidebar project nav ────────────────────────────
function renderSidebar() {
  const nav = document.getElementById('project-nav');
  const all = taskCount(null);

  const allItem = navItemHTML('', 'All Tasks', null, all, !state.filter.projectId);
  const projectItems = state.projects.map(p =>
    navItemHTML(p.id, p.name, p.color, taskCount(p.id), state.filter.projectId === p.id)
  ).join('');

  nav.innerHTML = `
    <button class="nav-item ${!state.filter.projectId ? 'active' : ''}"
      data-project-id="" aria-current="${!state.filter.projectId ? 'page' : 'false'}">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="2" rx="1" fill="currentColor"/>
        <rect x="3" y="11" width="13" height="2" rx="1" fill="currentColor"/>
        <rect x="3" y="17" width="9" height="2" rx="1" fill="currentColor"/>
      </svg>
      All Tasks
      ${all > 0 ? `<span class="nav-item-count">${all}</span>` : ''}
    </button>
    ${state.projects.length ? `<div class="nav-section-label">Projects</div>` : ''}
    ${state.projects.map(p => {
      const active = state.filter.projectId === p.id;
      const count = taskCount(p.id);
      return `<button class="nav-item ${active ? 'active' : ''}"
        data-project-id="${esc(p.id)}" aria-current="${active ? 'page' : 'false'}"
        style="${active ? `--nav-accent:${esc(p.color)}` : ''}">
        <span class="project-dot" style="background:${esc(p.color)}"></span>
        <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(p.name)}</span>
        ${count > 0 ? `<span class="nav-item-count">${count}</span>` : ''}
      </button>`;
    }).join('')}
  `;

  // Update view title
  const titleEl = document.getElementById('view-title');
  if (state.filter.projectId) {
    const p = projectById(state.filter.projectId);
    titleEl.textContent = p ? p.name : 'Tasks';
  } else {
    titleEl.textContent = 'All Tasks';
  }
}

function navItemHTML(id, name, color, count, active) { return ''; } // used inline above

// ── Render: Task list ──────────────────────────────────────
function renderTasks() {
  const list = document.getElementById('task-list');
  const empty = document.getElementById('empty-state');
  const skeleton = document.getElementById('skeleton-list');

  skeleton.classList.add('hidden');

  const visible = applyFilters(state.tasks, state.filter);

  if (visible.length === 0) {
    list.innerHTML = '';
    empty.hidden = false;
    updateEmptyState();
    return;
  }
  empty.hidden = true;

  list.innerHTML = visible.map(t => taskCardHTML(t)).join('');
}

function updateEmptyState() {
  const title = document.getElementById('empty-title');
  const sub = document.getElementById('empty-subtitle');
  const { status, projectId, searchQuery } = state.filter;

  if (searchQuery.trim()) {
    title.textContent = 'No matching tasks';
    sub.textContent = 'Try a different search term';
    return;
  }
  if (status === 'completed') {
    title.textContent = 'No completed tasks';
    sub.innerHTML = 'Complete a task and it will appear here';
    return;
  }
  if (status === 'overdue') {
    title.textContent = 'No overdue tasks';
    sub.innerHTML = "You're all caught up!";
    return;
  }
  title.textContent = 'No tasks here';
  sub.innerHTML = 'Press <kbd>+</kbd> to add your first task';
}

function taskCardHTML(task) {
  const status = getTaskStatus(task);
  const project = task.projectId ? projectById(task.projectId) : null;

  const dueBadge = task.dueDate
    ? `<span class="badge ${status === 'overdue' ? 'badge-overdue' : 'badge-due'}">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
          <path d="M12 7v5l3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        ${status === 'overdue' ? 'Overdue · ' : ''}${esc(formatDate(task.dueDate))}
       </span>`
    : '';

  const priorityBadge = task.priority && task.priority !== 'none'
    ? `<span class="badge badge-priority-${esc(task.priority)}">${esc(task.priority)}</span>`
    : '';

  const projectBadge = project
    ? `<span class="badge badge-project" style="background:${esc(project.color)}22;color:${esc(project.color)}">${esc(project.name)}</span>`
    : '';

  return `
    <li class="task-card ${esc(status)}" data-id="${esc(task.id)}">
      <div class="task-checkbox-wrap">
        <input type="checkbox" class="task-checkbox" data-action="toggle" data-id="${esc(task.id)}"
          ${task.completed ? 'checked' : ''} aria-label="Mark task complete">
      </div>
      <div class="task-body">
        <div class="task-title">${esc(task.title)}</div>
        ${task.description ? `<div class="task-description">${esc(task.description)}</div>` : ''}
        ${dueBadge || priorityBadge || projectBadge
          ? `<div class="task-meta">${dueBadge}${priorityBadge}${projectBadge}</div>`
          : ''}
      </div>
      <div class="task-actions">
        <button class="icon-btn" data-action="edit" data-id="${esc(task.id)}" aria-label="Edit task" title="Edit">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
        <button class="icon-btn danger" data-action="delete" data-id="${esc(task.id)}" aria-label="Delete task" title="Delete">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <polyline points="3 6 5 6 21 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M19 6l-1 14H6L5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M10 11v6M14 11v6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M9 6V4h6v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </li>`;
}

// ── Render: Task form project options ──────────────────────
function populateTaskFormProjects() {
  const sel = document.getElementById('task-project');
  sel.innerHTML = '<option value="">None</option>' +
    state.projects.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
}

// ── Modal helpers ──────────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  el.hidden = false;
  el.removeAttribute('hidden');
  // Focus first focusable element
  requestAnimationFrame(() => {
    const first = el.querySelector('input:not([type=hidden]), textarea, select, button');
    first?.focus();
  });
}

function closeModal(id) {
  const el = document.getElementById(id);
  el.hidden = true;
}

function openTaskModal(task = null) {
  populateTaskFormProjects();
  const form = document.getElementById('task-form');
  const titleEl = document.getElementById('task-modal-title');
  const submitBtn = document.getElementById('task-submit-btn');

  form.reset();
  hideError('task-title-error');
  document.getElementById('task-id').value = task ? task.id : '';

  if (task) {
    titleEl.textContent = 'Edit Task';
    submitBtn.textContent = 'Save Changes';
    document.getElementById('task-title').value = task.title;
    document.getElementById('task-description').value = task.description ?? '';
    document.getElementById('task-due-date').value = task.dueDate ?? '';
    document.getElementById('task-priority').value = task.priority ?? 'none';
    document.getElementById('task-project').value = task.projectId ?? '';
  } else {
    titleEl.textContent = 'New Task';
    submitBtn.textContent = 'Add Task';
    // Pre-select active project filter
    if (state.filter.projectId) {
      document.getElementById('task-project').value = state.filter.projectId;
    }
  }
  openModal('task-modal');
}

// ── Error display ──────────────────────────────────────────
function showError(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.hidden = false;
}
function hideError(id) {
  const el = document.getElementById(id);
  el.hidden = true;
  el.textContent = '';
}

// ── Color picker ───────────────────────────────────────────
function renderColorPicker(selected = PROJECT_COLORS[0]) {
  const picker = document.getElementById('color-picker');
  picker.innerHTML = PROJECT_COLORS.map((c, i) =>
    `<button type="button" class="color-swatch ${c === selected ? 'selected' : ''}"
      style="background:${c}" data-color="${esc(c)}"
      aria-label="Color ${i + 1}" title="${c}"
      ${c === selected ? 'aria-pressed="true"' : 'aria-pressed="false"'}></button>`
  ).join('');
}

// ── Event handlers ─────────────────────────────────────────
function handleTaskFormSubmit(e) {
  e.preventDefault();
  hideError('task-title-error');

  const id = document.getElementById('task-id').value;
  const title = document.getElementById('task-title').value;
  const description = document.getElementById('task-description').value;
  const dueDate = document.getElementById('task-due-date').value || null;
  const priority = document.getElementById('task-priority').value;
  const projectId = document.getElementById('task-project').value || null;

  try {
    if (id) {
      // Edit
      const idx = state.tasks.findIndex(t => t.id === id);
      if (idx !== -1) {
        state.tasks[idx] = updateTask(state.tasks[idx], { title, description, dueDate, priority, projectId });
      }
    } else {
      // Create
      state.tasks.unshift(createTask({ title, description, dueDate, priority, projectId }));
    }
    persist();
    renderSidebar();
    renderTasks();
    closeModal('task-modal');
  } catch (err) {
    showError('task-title-error', err.message);
    document.getElementById('task-title').focus();
  }
}

function handleProjectFormSubmit(e) {
  e.preventDefault();
  hideError('project-name-error');

  const name = document.getElementById('project-name').value;
  const selectedSwatch = document.querySelector('#color-picker .color-swatch.selected');
  const color = selectedSwatch?.dataset.color ?? PROJECT_COLORS[0];

  try {
    const project = createProject({ name, color });
    state.projects.push(project);
    persist();
    renderSidebar();
    closeModal('project-modal');
  } catch (err) {
    showError('project-name-error', err.message);
    document.getElementById('project-name').focus();
  }
}

function handleToggleTask(id) {
  const idx = state.tasks.findIndex(t => t.id === id);
  if (idx === -1) return;
  state.tasks[idx] = { ...state.tasks[idx], completed: !state.tasks[idx].completed, updatedAt: new Date().toISOString() };
  persist();
  renderSidebar();
  renderTasks();
}

function handleDeleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  persist();
  renderSidebar();
  renderTasks();
}

function handleEditTask(id) {
  const task = state.tasks.find(t => t.id === id);
  if (task) openTaskModal(task);
}

function handleProjectSelect(projectId) {
  state.filter.projectId = projectId || null;
  renderSidebar();
  renderTasks();
}

function handleThemeToggle() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  saveTheme(next);
}

// ── Delegate events on task list ───────────────────────────
function handleTaskListClick(e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const { action, id } = btn.dataset;
  if (action === 'toggle') handleToggleTask(id);
  if (action === 'edit') handleEditTask(id);
  if (action === 'delete') handleDeleteTask(id);
}

function handleTaskListChange(e) {
  const cb = e.target.closest('[data-action="toggle"]');
  if (!cb) return;
  handleToggleTask(cb.dataset.id);
}

// ── Wire all events ────────────────────────────────────────
function wireEvents() {
  // FAB
  document.getElementById('add-task-fab').addEventListener('click', () => openTaskModal());

  // Task form
  document.getElementById('task-form').addEventListener('submit', handleTaskFormSubmit);

  // Project form
  document.getElementById('project-form').addEventListener('submit', handleProjectFormSubmit);

  // Add project button
  document.getElementById('add-project-btn').addEventListener('click', () => {
    document.getElementById('project-form').reset();
    hideError('project-name-error');
    renderColorPicker();
    openModal('project-modal');
  });

  // Theme toggle
  document.getElementById('theme-toggle').addEventListener('click', handleThemeToggle);

  // Sidebar toggle (mobile)
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  sidebarToggle?.addEventListener('click', () => sidebar.classList.toggle('open'));

  // Close modals via overlay click or [data-close-modal]
  document.addEventListener('click', e => {
    // Close button
    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) { closeModal(closeBtn.dataset.closeModal); return; }

    // Overlay click
    if (e.target.classList.contains('modal-overlay')) {
      closeModal(e.target.id);
    }
  });

  // Escape to close modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      ['task-modal', 'project-modal'].forEach(id => {
        if (!document.getElementById(id).hidden) closeModal(id);
      });
    }
  });

  // Project nav (delegated)
  document.getElementById('project-nav').addEventListener('click', e => {
    const btn = e.target.closest('[data-project-id]');
    if (!btn) return;
    handleProjectSelect(btn.dataset.projectId);
  });

  // Filter controls
  document.getElementById('filter-status').addEventListener('change', e => {
    state.filter.status = e.target.value;
    renderTasks();
  });
  document.getElementById('filter-sort').addEventListener('change', e => {
    state.filter.sortOrder = e.target.value;
    renderTasks();
  });

  // Search
  let searchTimer;
  document.getElementById('search-input').addEventListener('input', e => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.filter.searchQuery = e.target.value;
      renderTasks();
    }, 150);
  });

  // Task list (delegated)
  const taskList = document.getElementById('task-list');
  taskList.addEventListener('click', handleTaskListClick);
  taskList.addEventListener('change', handleTaskListChange);

  // Color picker (delegated)
  document.getElementById('color-picker').addEventListener('click', e => {
    const swatch = e.target.closest('.color-swatch');
    if (!swatch) return;
    document.querySelectorAll('.color-swatch').forEach(s => {
      s.classList.remove('selected');
      s.setAttribute('aria-pressed', 'false');
    });
    swatch.classList.add('selected');
    swatch.setAttribute('aria-pressed', 'true');
  });
}

// ── Bootstrap ──────────────────────────────────────────────
function boot() {
  const stored = load();
  state.tasks = stored.tasks;
  state.projects = stored.projects;
  state.preferences = stored.preferences ?? { lastProjectId: null };

  // Restore last filter from preferences
  if (stored.preferences?.lastFilter) {
    Object.assign(state.filter, stored.preferences.lastFilter);
  }

  wireEvents();
  renderSidebar();

  // Simulate brief load delay for skeleton animation visibility
  setTimeout(() => {
    renderTasks();
    // Sync filter controls to restored state
    document.getElementById('filter-status').value = state.filter.status;
    document.getElementById('filter-sort').value = state.filter.sortOrder;
  }, 300);
}

document.addEventListener('DOMContentLoaded', boot);
