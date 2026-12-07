import type { Course } from "../data";

interface RegisteredListProps {
  registered: Course[];
  totalCredits: number;
  maxCredits: number;
  onDrop: (course: Course) => void;
}

export default function RegisteredList({
  registered,
  totalCredits,
  maxCredits,
  onDrop,
}: RegisteredListProps) {
  return (
    <aside className="card">
      <div className="registered-panel-header">
        <h2 className="section-title" style={{ marginBottom: 0 }}>
          Registered Courses
        </h2>
        <span className="credit-summary">
          Total credits: {totalCredits} / {maxCredits}
        </span>
      </div>

      {registered.length === 0 ? (
        <p className="empty-state">
          No courses registered yet. Click <strong>Take</strong> on an offered
          course to register.
        </p>
      ) : (
        <ul className="registered-list">
          {registered.map((course) => (
            <li key={course.code} className="registered-item">
              <div className="registered-item-info">
                <span className="registered-item-code">
                  {course.code} ({course.credits} cr)
                </span>
                <span className="registered-item-name">{course.name}</span>
              </div>
              <button
                type="button"
                className="btn btn-drop"
                onClick={() => onDrop(course)}
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
