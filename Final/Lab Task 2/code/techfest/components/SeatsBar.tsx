interface SeatsBarProps {
  booked: number;
  seats: number;
}

export default function SeatsBar({ booked, seats }: SeatsBarProps) {
  const percent =
    seats > 0 ? Math.min(100, Math.round((booked / seats) * 100)) : 0;
  const isFull = booked >= seats;
  const remaining = Math.max(0, seats - booked);

  const fillColor = isFull ? "bg-red-500" : "bg-blue-600";
  const statusColor = isFull ? "font-semibold text-red-600" : "text-slate-600";

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-700">
          {booked} / {seats} seats booked
        </span>
        <span className={statusColor}>
          {isFull ? "Full" : `${remaining} left`}
        </span>
      </div>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${booked} of ${seats} seats booked`}
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${fillColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
