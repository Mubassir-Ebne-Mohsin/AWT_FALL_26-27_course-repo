import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function RegistrationHomePage() {
  return (
    <div className="home-grid">
      <section className="card">
        <h1 className="page-title">Welcome to AIUB Course Registration</h1>
        <p className="page-subtitle">
          Review your academic profile and the four registration rules below
          before selecting your courses for this semester.
        </p>

        <div className="student-bar" style={{ marginBottom: 0 }}>
          <div className="student-meta">
            <span>
              <strong>Student Name:</strong> {student.name}
            </span>
            <span>
              <strong>Student ID:</strong> {student.id}
            </span>
            <span>
              <strong>Completed Courses:</strong>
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
      </section>

      <section className="card">
        <h2 className="section-title">Course Registration Rules</h2>
        <p className="page-subtitle" style={{ marginBottom: "12px" }}>
          Before adding a course, the system checks the following four rules in
          order:
        </p>

        <div className="table-wrap">
          <table className="rules-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Rule</th>
                <th>Requirement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>
                  <strong>No duplicate</strong>
                </td>
                <td>The course must not already be registered.</td>
              </tr>
              <tr>
                <td>2</td>
                <td>
                  <strong>Prerequisite</strong>
                </td>
                <td>
                  Every prerequisite of the course must be in your completed
                  courses list (courses with no prerequisite can be taken by
                  anyone).
                </td>
              </tr>
              <tr>
                <td>3</td>
                <td>
                  <strong>Seat limit</strong>
                </td>
                <td>
                  The course must have fewer than {MAX_SEATS} enrolled students.
                </td>
              </tr>
              <tr>
                <td>4</td>
                <td>
                  <strong>Credit limit</strong>
                </td>
                <td>
                  Your current registered credits plus the new course credits
                  must be {MAX_CREDITS} or less.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="home-actions">
          <Link href="/registration/register" className="btn btn-primary">
            Start Registration
          </Link>
          <Link href="/registration/courses" className="btn btn-secondary">
            View Offered Courses
          </Link>
        </div>
      </section>
    </div>
  );
}
