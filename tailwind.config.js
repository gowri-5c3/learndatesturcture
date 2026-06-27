/* ============================================================
 * storage.js — LocalStorage history (save, restore, delete, clear)
 * and theme persistence. Pure frontend, no backend.
 * ============================================================ */

const HISTORY_KEY = 'dsa-hub:history';
const THEME_KEY = 'dsa-hub:theme';

/**
 * @typedef {Object} HistoryEntry
 * @property {string} id
 * @property {string} topicId
 * @property {string} title
 * @property {string} category
 * @property {number} timestamp
 * @property {unknown} state
 */

function read() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(entries) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(entries.slice(0, 50)));
  } catch {
    /* quota — ignore */
  }
}

export const Storage = {
  list() {
    return read().sort((a, b) => b.timestamp - a.timestamp);
  },

  add(entry) {
    const full = {
      ...entry,
      id: `h_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      timestamp: Date.now(),
    };
    const entries = read();
    entries.unshift(full);
    write(entries);
    return full;
  },

  get(id) {
    return read().find((e) => e.id === id);
  },

  remove(id) {
    write(read().filter((e) => e.id !== id));
  },

  clear() {
    write([]);
  },

  getTheme() {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'dark' || t === 'light' ? t : null;
  },

  setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  },
};
