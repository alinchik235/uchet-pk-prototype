const STORAGE_PREFIX = 'uchetpk:';

function withPrefix(key: string): string {
  return `${STORAGE_PREFIX}${key}`;
}

export function loadFromStorage<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(withPrefix(key));
    return raw === null ? null : (JSON.parse(raw) as T);
  } catch {
    return null;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(withPrefix(key), JSON.stringify(value));
  } catch {
    // Хранилище может быть недоступно или переполнено — не роняем интерфейс.
  }
}

export function removeFromStorage(key: string): void {
  try {
    window.localStorage.removeItem(withPrefix(key));
  } catch {
    // Игнорируем ошибки доступа к localStorage.
  }
}
