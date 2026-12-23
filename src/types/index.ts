export interface ElectronVersions {
  electron: string;
  chrome: string;
  node: string;
}

export interface ElectronAPI {
  platform: string;
  versions: ElectronVersions;
}

export type ComputerClass =
  | 'Учебный класс'
  | 'Лаборатория'
  | 'Административный'
  | 'Серверная'
  | 'Библиотека';

export type ComputerStatus =
  | 'В работе'
  | 'На обслуживании'
  | 'В ремонте'
  | 'На складе'
  | 'Списано';

export interface MaintenanceRecord {
  id: string;
  /** Дата выполнения работ в формате YYYY-MM-DD. */
  date: string;
  description: string;
  executor: string;
  /** Момент создания записи (ISO), используется для сортировки. */
  createdAt: string;
}

export interface Computer {
  id: string;
  inventoryNumber: string;
  name: string;
  computerClass: ComputerClass;
  status: ComputerStatus;
  location: string;
  responsible: string;
  cpu: string;
  ramGb: number;
  storageGb: number;
  os: string;
  commissionedAt: string;
  maintenanceHistory: MaintenanceRecord[];
}

export interface MaintenanceFormValues {
  date: string;
  description: string;
  executor: string;
}

export interface ComputerFilters {
  search: string;
  computerClass: ComputerClass | 'all';
  status: ComputerStatus | 'all';
}
