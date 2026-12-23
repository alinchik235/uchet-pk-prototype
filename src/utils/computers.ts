import { createMockComputers } from '../data/mockComputers';
import type {
  Computer,
  ComputerClass,
  ComputerFilters,
  ComputerStatus,
  MaintenanceFormValues,
  MaintenanceRecord,
} from '../types';
import { loadFromStorage, saveToStorage } from './storage';

export const COMPUTERS_STORAGE_KEY = 'computers';

export const COMPUTER_CLASSES: ComputerClass[] = [
  'Учебный класс',
  'Лаборатория',
  'Административный',
  'Серверная',
  'Библиотека',
];

export const COMPUTER_STATUSES: ComputerStatus[] = [
  'В работе',
  'На обслуживании',
  'В ремонте',
  'На складе',
  'Списано',
];

export const EMPTY_FILTERS: ComputerFilters = {
  search: '',
  computerClass: 'all',
  status: 'all',
};

function isComputer(value: unknown): value is Computer {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Partial<Computer>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.inventoryNumber === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.computerClass === 'string' &&
    typeof candidate.status === 'string' &&
    Array.isArray(candidate.maintenanceHistory)
  );
}

export function loadComputers(): Computer[] {
  const stored = loadFromStorage<unknown>(COMPUTERS_STORAGE_KEY);

  if (Array.isArray(stored) && stored.length > 0 && stored.every(isComputer)) {
    return stored;
  }

  return createMockComputers();
}

export function saveComputers(computers: Computer[]): void {
  saveToStorage(COMPUTERS_STORAGE_KEY, computers);
}

export function filterComputers(
  computers: Computer[],
  filters: ComputerFilters,
): Computer[] {
  const query = filters.search.trim().toLowerCase();

  return computers.filter((computer) => {
    const matchesQuery =
      query.length === 0 ||
      computer.name.toLowerCase().includes(query) ||
      computer.inventoryNumber.toLowerCase().includes(query) ||
      computer.location.toLowerCase().includes(query) ||
      computer.responsible.toLowerCase().includes(query);

    const matchesClass =
      filters.computerClass === 'all' ||
      computer.computerClass === filters.computerClass;

    const matchesStatus =
      filters.status === 'all' || computer.status === filters.status;

    return matchesQuery && matchesClass && matchesStatus;
  });
}

export function hasActiveFilters(filters: ComputerFilters): boolean {
  return (
    filters.search.trim().length > 0 ||
    filters.computerClass !== 'all' ||
    filters.status !== 'all'
  );
}

export function createMaintenanceRecord(
  values: MaintenanceFormValues,
): MaintenanceRecord {
  const uniquePart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  return {
    id: `mnt-${uniquePart}`,
    date: values.date,
    description: values.description.trim(),
    executor: values.executor.trim(),
    createdAt: new Date().toISOString(),
  };
}

export function sortMaintenanceHistory(
  history: MaintenanceRecord[],
): MaintenanceRecord[] {
  return [...history].sort((a, b) => {
    if (a.date !== b.date) {
      return a.date < b.date ? 1 : -1;
    }
    return a.createdAt < b.createdAt ? 1 : -1;
  });
}

export function formatDate(date: string): string {
  const [year, month, day] = date.split('-');

  if (!year || !month || !day) {
    return date;
  }

  return `${day}.${month}.${year}`;
}

export function getTodayDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function getStatusModifier(status: ComputerStatus): string {
  switch (status) {
    case 'В работе':
      return 'work';
    case 'На обслуживании':
      return 'maintenance';
    case 'В ремонте':
      return 'repair';
    case 'На складе':
      return 'storage';
    case 'Списано':
      return 'retired';
  }
}
