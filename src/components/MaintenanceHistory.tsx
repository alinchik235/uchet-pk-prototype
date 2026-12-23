import type { MaintenanceRecord } from '../types';
import { formatDate, sortMaintenanceHistory } from '../utils/computers';

interface MaintenanceHistoryProps {
  history: MaintenanceRecord[];
}

export function MaintenanceHistory({ history }: MaintenanceHistoryProps) {
  if (history.length === 0) {
    return (
      <p className="maintenance-history__empty">
        Записей об обслуживании пока нет.
      </p>
    );
  }

  const sortedHistory = sortMaintenanceHistory(history);

  return (
    <ol className="maintenance-history">
      {sortedHistory.map((record) => (
        <li key={record.id} className="maintenance-history__item">
          <div className="maintenance-history__meta">
            <span className="maintenance-history__date">
              {formatDate(record.date)}
            </span>
            <span className="maintenance-history__executor">
              {record.executor}
            </span>
          </div>
          <p className="maintenance-history__description">
            {record.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
