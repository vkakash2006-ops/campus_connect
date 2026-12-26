import { getStatusBadgeClass } from '../../utils/helpers';

export default function Badge({ children, variant, className = '' }) {
  const colorClass = variant ? getStatusBadgeClass(variant) : getStatusBadgeClass(children);
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass} ${className}`}
    >
      {children}
    </span>
  );
}
