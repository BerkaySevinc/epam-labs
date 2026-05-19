const STORAGE_KEY = 'task-manager:data';
const THEME_KEY = 'task-manager:theme';
let _saveTimer = null;

function defaultData() {
  return {
    tasks: [],
    projects: [],
    preferences: {
      lastProjectId: null,
      lastFilter: { status: 'all', searchQuery: '', sortOrder: 'date' },
    },
  };
}

export function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      preferences: parsed.preferences ?? defaultData().preferences,
    };
  } catch {
    return defaultData();
  }
}

export function save(data) {
  if (_saveTimer) clearTimeout(_saveTimer);
  _saveTimer = setTimeout(() => _write(data), 200);
}

export function saveNow(data) {
  if (_saveTimer) { clearTimeout(_saveTimer); _saveTimer = null; }
  _write(data);
}

function _write(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch { /* quota exceeded or private mode */ }
}

export function loadTheme() {
  try { return localStorage.getItem(THEME_KEY); } catch { return null; }
}

export function saveTheme(theme) {
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* ignore */ }
}
