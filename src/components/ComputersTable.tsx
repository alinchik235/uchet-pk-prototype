import type { Computer } from '../types';
import { StatusBadge } from './StatusBadge';

interface ComputersTableProps {
  computers: Computer[];
  selectedId: string | null;
  onSelect: (computerId: string) => void;
}

export function ComputersTable({
  computers,
  selectedId,
  onSelect,
}: ComputersTableProps) {
  if (computers.length === 0) {
    return (
      <div className="table-empty">
        <p className="table-empty__title">Компьютеры не найдены</p>
        <p className="table-empty__text">
          Попробуйте изменить поисковый запрос или сбросить фильтры.
        </p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="computers-table">
        <thead>
          <tr>
            <th scope="col">Инв. №</th>
            <th scope="col">Название</th>
            <th scope="col">Класс</th>
            <th scope="col">Статус</th>
            <th scope="col">Аудитория</th>
            <th scope="col" className="computers-table__number">
              Обслуживаний
            </th>
          </tr>
        </thead>
        <tbody>
          {computers.map((computer) => (
            <tr
              key={computer.id}
              className={
                computer.id === selectedId
                  ? 'computers-table__row computers-table__row--selected'
                  : 'computers-table__row'
              }
              tabIndex={0}
              aria-label={`Открыть карточку: ${computer.name}`}
              onClick={() => onSelect(computer.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelect(computer.id);
                }
              }}
            >
              <td className="computers-table__inventory">
                {computer.inventoryNumber}
              </td>
              <td>
                <span className="computers-table__name">{computer.name}</span>
              </td>
              <td>{computer.computerClass}</td>
              <td>
                <StatusBadge status={computer.status} />
              </td>
              <td>{computer.location}</td>
              <td className="computers-table__number">
                {computer.maintenanceHistory.length}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
