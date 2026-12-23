import type { ComputerStatus } from '../types';
import { getStatusModifier } from '../utils/computers';

interface StatusBadgeProps {
  status: ComputerStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`status-badge status-badge--${getStatusModifier(status)}`}>
      {status}
    </span>
  );
}
