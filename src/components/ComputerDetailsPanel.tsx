import { useEffect } from 'react';
import type { Computer, MaintenanceFormValues } from '../types';
import { formatDate } from '../utils/computers';
import { MaintenanceForm } from './MaintenanceForm';
import { MaintenanceHistory } from './MaintenanceHistory';
import { StatusBadge } from './StatusBadge';

interface ComputerDetailsPanelProps {
  computer: Computer;
  onClose: () => void;
  onAddMaintenance: (values: MaintenanceFormValues) => void;
}

export function ComputerDetailsPanel({
  computer,
  onClose,
  onAddMaintenance,
}: ComputerDetailsPanelProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="details-overlay"
      role="presentation"
      onClick={onClose}
    >
      <aside
        className="details-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="details-panel__header">
          <div>
            <p className="details-panel__eyebrow">
              {computer.inventoryNumber}
            </p>
            <h2 id="details-title" className="details-panel__title">
              {computer.name}
            </h2>
            <div className="details-panel__status">
              <StatusBadge status={computer.status} />
            </div>
          </div>
          <button
            className="details-panel__close"
            type="button"
            aria-label="Закрыть карточку компьютера"
            onClick={onClose}
          >
            ×
          </button>
        </header>

        <div className="details-panel__body">
          <section className="details-section" aria-labelledby="info-heading">
            <h3 id="info-heading" className="details-section__title">
              Основная информация
            </h3>
            <dl className="details-grid">
              <div className="details-grid__item">
                <dt>Класс</dt>
                <dd>{computer.computerClass}</dd>
              </div>
              <div className="details-grid__item">
                <dt>Аудитория</dt>
                <dd>{computer.location}</dd>
              </div>
              <div className="details-grid__item">
                <dt>Ответственный</dt>
                <dd>{computer.responsible}</dd>
              </div>
              <div className="details-grid__item">
                <dt>Дата ввода в эксплуатацию</dt>
                <dd>{formatDate(computer.commissionedAt)}</dd>
              </div>
              <div className="details-grid__item">
                <dt>Процессор</dt>
                <dd>{computer.cpu}</dd>
              </div>
              <div className="details-grid__item">
                <dt>Оперативная память</dt>
                <dd>{computer.ramGb} ГБ</dd>
              </div>
              <div className="details-grid__item">
                <dt>Накопитель</dt>
                <dd>{computer.storageGb} ГБ</dd>
              </div>
              <div className="details-grid__item">
                <dt>Операционная система</dt>
                <dd>{computer.os}</dd>
              </div>
            </dl>
          </section>

          <section
            className="details-section"
            aria-labelledby="history-heading"
          >
            <h3 id="history-heading" className="details-section__title">
              История обслуживания
              <span className="details-section__count">
                {computer.maintenanceHistory.length}
              </span>
            </h3>
            <MaintenanceHistory history={computer.maintenanceHistory} />
          </section>

          <section className="details-section" aria-labelledby="form-heading">
            <h3 id="form-heading" className="details-section__title">
              Добавить запись об обслуживании
            </h3>
            <MaintenanceForm onSubmit={onAddMaintenance} />
          </section>
        </div>
      </aside>
    </div>
  );
}
