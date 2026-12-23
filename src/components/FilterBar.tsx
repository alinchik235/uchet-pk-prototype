import type { ComputerFilters } from '../types';
import {
  COMPUTER_CLASSES,
  COMPUTER_STATUSES,
  hasActiveFilters,
} from '../utils/computers';

interface FilterBarProps {
  filters: ComputerFilters;
  shownCount: number;
  totalCount: number;
  onChange: (filters: ComputerFilters) => void;
  onReset: () => void;
}

export function FilterBar({
  filters,
  shownCount,
  totalCount,
  onChange,
  onReset,
}: FilterBarProps) {
  const filtersActive = hasActiveFilters(filters);

  return (
    <section className="filter-bar" aria-label="Фильтры и поиск">
      <div className="filter-bar__fields">
        <label className="field field--search">
          <span className="field__label">Поиск</span>
          <input
            className="field__control"
            type="search"
            value={filters.search}
            placeholder="Название, инвентарный номер, аудитория…"
            onChange={(event) =>
              onChange({ ...filters, search: event.target.value })
            }
          />
        </label>

        <label className="field">
          <span className="field__label">Класс</span>
          <select
            className="field__control"
            value={filters.computerClass}
            onChange={(event) =>
              onChange({
                ...filters,
                computerClass: event.target
                  .value as ComputerFilters['computerClass'],
              })
            }
          >
            <option value="all">Все классы</option>
            {COMPUTER_CLASSES.map((computerClass) => (
              <option key={computerClass} value={computerClass}>
                {computerClass}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Статус</span>
          <select
            className="field__control"
            value={filters.status}
            onChange={(event) =>
              onChange({
                ...filters,
                status: event.target.value as ComputerFilters['status'],
              })
            }
          >
            <option value="all">Все статусы</option>
            {COMPUTER_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <button
          className="button button--ghost filter-bar__reset"
          type="button"
          onClick={onReset}
          disabled={!filtersActive}
        >
          Сбросить фильтры
        </button>
      </div>

      <p className="filter-bar__summary" aria-live="polite">
        Показано <strong>{shownCount}</strong> из <strong>{totalCount}</strong>{' '}
        компьютеров
      </p>
    </section>
  );
}
