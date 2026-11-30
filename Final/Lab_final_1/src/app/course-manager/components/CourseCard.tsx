interface CourseCardProps {
  name: string;
  students: number;
  onAddStudent: () => void;
  onDelete: () => void;
}

export function CourseCard({
  name,
  students,
  onAddStudent,
  onDelete,
}: CourseCardProps) {
  const isPopular = students >= 40;

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <span>
            {students} {students === 1 ? "student" : "students"}
          </span>
          {isPopular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-orange-700 ring-1 ring-inset ring-orange-200">
              🔥 Popular
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onAddStudent}
          className="cursor-pointer rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100 active:scale-[0.98]"
        >
          +1 student
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-sm font-medium text-rose-700 transition hover:bg-rose-100 active:scale-[0.98]"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
