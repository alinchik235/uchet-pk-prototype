import { useEffect, useMemo, useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { ComputerDetailsPanel } from '../components/ComputerDetailsPanel';
import { ComputersTable } from '../components/ComputersTable';
import { FilterBar } from '../components/FilterBar';
import type {
  Computer,
  ComputerFilters,
  MaintenanceFormValues,
} from '../types';
import {
  EMPTY_FILTERS,
  createMaintenanceRecord,
  filterComputers,
  loadComputers,
  saveComputers,
} from '../utils/computers';

export function HomePage() {
  const [computers, setComputers] = useState<Computer[]>(() => loadComputers());
  const [filters, setFilters] = useState<ComputerFilters>(EMPTY_FILTERS);
  const [selectedComputerId, setSelectedComputerId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    saveComputers(computers);
  }, [computers]);

  const filteredComputers = useMemo(
    () => filterComputers(computers, filters),
    [computers, filters],
  );

  const selectedComputer =
    computers.find((computer) => computer.id === selectedComputerId) ?? null;

  const inWorkCount = computers.filter(
    (computer) => computer.status === 'В работе',
  ).length;
  const attentionCount = computers.filter(
    (computer) =>
      computer.status === 'На обслуживании' || computer.status === 'В ремонте',
  ).length;

  const handleAddMaintenance = (
    computerId: string,
    values: MaintenanceFormValues,
  ) => {
    const record = createMaintenanceRecord(values);

    setComputers((prev) =>
      prev.map((computer) =>
        computer.id === computerId
          ? {
              ...computer,
              maintenanceHistory: [...computer.maintenanceHistory, record],
            }
          : computer,
      ),
    );
  };

  return (
    <div className="app-shell">
      <AppHeader />

      <main className="app-content">
        <section className="summary" aria-label="Сводка по технике">
          <article className="summary-card">
            <span className="summary-card__label">Всего компьютеров</span>
            <span className="summary-card__value">{computers.length}</span>
          </article>
          <article className="summary-card summary-card--work">
            <span className="summary-card__label">В работе</span>
            <span className="summary-card__value">{inWorkCount}</span>
          </article>
          <article className="summary-card summary-card--attention">
            <span className="summary-card__label">
              Обслуживание и ремонт
            </span>
            <span className="summary-card__value">{attentionCount}</span>
          </article>
        </section>

        <FilterBar
          filters={filters}
          shownCount={filteredComputers.length}
          totalCount={computers.length}
          onChange={setFilters}
          onReset={() => setFilters(EMPTY_FILTERS)}
        />

        <section className="table-section" aria-label="Список компьютеров">
          <div className="table-section__header">
            <h2 className="table-section__title">Компьютеры</h2>
            <p className="table-section__hint">
              Нажмите на строку, чтобы открыть карточку и историю обслуживания
            </p>
          </div>
          <ComputersTable
            computers={filteredComputers}
            selectedId={selectedComputerId}
            onSelect={setSelectedComputerId}
          />
        </section>
      </main>

      {selectedComputer && (
        <ComputerDetailsPanel
          computer={selectedComputer}
          onClose={() => setSelectedComputerId(null)}
          onAddMaintenance={(values) =>
            handleAddMaintenance(selectedComputer.id, values)
          }
        />
      )}
    </div>
  );
}
