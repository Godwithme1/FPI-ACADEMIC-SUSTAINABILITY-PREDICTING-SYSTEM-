// helper for storing and retrieving predictions/datasets
export const STORAGE_KEY = "fpi_frontend_store_v1";

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { predictions: [], datasets: [] };
    return JSON.parse(raw);
  } catch (e) {
    return { predictions: [], datasets: [] };
  }
}

export function saveStore(store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}
