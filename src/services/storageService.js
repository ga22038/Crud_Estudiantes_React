import { STORAGE_KEYS } from "../constants/storageKeys.js";

function readJson(storageArea, key, fallbackValue) {
  try {
    const rawValue = storageArea.getItem(key);

    if (!rawValue) {
      return fallbackValue;
    }

    return JSON.parse(rawValue) ?? fallbackValue;
  } catch (error) {
    console.error(`No fue posible leer la clave "${key}".`, error);
    return fallbackValue;
  }
}

function writeJson(storageArea, key, value) {
  try {
    storageArea.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`No fue posible guardar la clave "${key}".`, error);
    return false;
  }
}

export function getStudentsStorage() {
  return readJson(window.localStorage, STORAGE_KEYS.students, []);
}

export function saveStudentsStorage(students) {
  return writeJson(window.localStorage, STORAGE_KEYS.students, students);
}

export function getDraftStorage() {
  return readJson(window.sessionStorage, STORAGE_KEYS.draft, null);
}

export function saveDraftStorage(draft) {
  return writeJson(window.sessionStorage, STORAGE_KEYS.draft, draft);
}

export function clearDraftStorage() {
  window.sessionStorage.removeItem(STORAGE_KEYS.draft);
}

export function getFiltersStorage() {
  return readJson(window.sessionStorage, STORAGE_KEYS.filters, {
    search: "",
    career: "",
    status: "",
  });
}

export function saveFiltersStorage(filters) {
  return writeJson(window.sessionStorage, STORAGE_KEYS.filters, filters);
}

export function clearFiltersStorage() {
  window.sessionStorage.removeItem(STORAGE_KEYS.filters);
}
