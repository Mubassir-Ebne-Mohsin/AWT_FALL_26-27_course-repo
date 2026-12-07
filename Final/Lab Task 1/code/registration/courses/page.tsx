import Link from "next/link";
import { initialCourses, MAX_SEATS, student } from "../data";

export default function OfferedCoursesPage() {
  return (
    <div>
      <div className="student-bar">
        <div className="student-meta">
          <span>
            <strong>Student:</strong> {student.name}
          </span>
          <span>
            <strong>ID:</strong> {student.id}
          </span>
          <span>
            <strong>Completed:</strong>
            <span className="completed-tags">
              {student.completed.map((code) => (
                <span key={code} className="tag">
                  {code}
                </span>
              ))}
            </span>
          </span>
        </div>
      </div>

      <section className="card">
        <h1 className="page-title">Offered Courses</h1>
        <p className="page-subtitle">
          Showing all {initialCourses.length} courses offered this semester.
          Click any course code to view full details and your eligibility.
        </p>

        <div className="table-wrap">
          <table className="course-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Course Name</th>
                <th>Credits</th>
                <th>Prerequisite</th>
                <th>Seats</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {initialCourses.map((course) => {
                const isFull = course.enrolled >= MAX_SEATS;
                const seatsLeft = MAX_SEATS - course.enrolled;
                const slug = course.code.replace(" ", "-");

                return (
                  <tr key={course.code}>
                    <td>
                      <Link
                        href={`/registration/courses/${slug}`}
                        className="course-code-link"
                      >
                        {course.code}
                      </Link>
                    </td>
                    <td>{course.name}</td>
                    <td>{course.credits}</td>
                    <td>
                      {course.prereq.length > 0
                        ? course.prereq.join(", ")
                        : "None"}
                    </td>
                    <td>
                      {course.enrolled} / {MAX_SEATS}
                    </td>
                    <td>
                      {isFull ? (
                        <span className="badge badge-full">FULL</span>
                      ) : (
                        <span className="badge badge-open">
                          {seatsLeft} seats left
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
