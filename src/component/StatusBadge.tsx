import type { TripStatus } from "../api";

const colors: Record<TripStatus, string> = {
  PENDING: "bg-yellow-200 text-yellow-800",
  IN_PROGRESS: "bg-blue-200 text-blue-800",
  COMPLETED: "bg-green-200 text-green-800",
};

function StatusBadge({ status }: { status: TripStatus }) {
  return (
    <span className={`px-2 py-1 rounded text-xs font-semibold ${colors[status]}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
