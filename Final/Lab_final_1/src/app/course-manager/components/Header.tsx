interface HeaderProps {
  totalCourses: number;
  popularCount: number;
}

export function Header({ totalCourses, popularCount }: HeaderProps) {
  return (
    <header className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Course Manager <span aria-hidden="true">⚛️</span>
        </h1>
        <p className="mt-1 text-base font-medium text-slate-600">
          Total courses: {totalCourses}
        </p>
      </div>
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-800 ring-1 ring-inset ring-amber-200">
          🔥 Popular (40+): {popularCount}
        </span>
      </div>
    </header>
  );
}
