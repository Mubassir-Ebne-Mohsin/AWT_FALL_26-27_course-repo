import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";

interface CourseDetailPageProps {
  params: Promise<{ code: string }>;
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { code } = await params;

  const course = initialCourses.find(
    (c) => c.code.replace(" ", "-") === code
  );

  if (!course) {
    notFound();
  }

  const isFull = course.enrolled >= MAX_SEATS;
  const seatsLeft = MAX_SEATS - course.enrolled;
  const missingPrereq = course.prereq.find(
    (p) => !student.completed.includes(p)
  );
  const isEligible = !missingPrereq;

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
              {student.completed.map((completedCode) => (
                <span key={completedCode} className="tag">
                  {completedCode}
                </span>
              ))}
            </span>
          </span>
        </div>
      </div>

      <section className="card detail-card">
        <h1 className="page-title">
          {course.code} — {course.name}
        </h1>
        <p className="page-subtitle">Course details and eligibility check</p>

        <div className="detail-list">
          <div className="detail-label">Course Code</div>
          <div className="detail-value">{course.code}</div>

          <div className="detail-label">Course Name</div>
          <div className="detail-value">{course.name}</div>

          <div className="detail-label">Credits</div>
          <div className="detail-value">{course.credits}</div>

          <div className="detail-label">Prerequisite</div>
          <div className="detail-value">
            {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
          </div>

          <div className="detail-label">Seats</div>
          <div className="detail-value">
            {course.enrolled} / {MAX_SEATS}{" "}
            {isFull ? (
              <span className="badge badge-full">FULL</span>
            ) : (
              <span className="badge badge-open">{seatsLeft} seats left</span>
            )}
          </div>

          <div className="detail-label">Eligibility</div>
          <div className="detail-value">
            {isEligible ? (
              <span className="badge badge-eligible">Eligible</span>
            ) : (
              <span className="badge badge-ineligible">
                Not eligible: missing {missingPrereq}
              </span>
            )}
          </div>
        </div>

        <div className="home-actions">
          <Link href="/registration/courses" className="btn btn-secondary">
            Back to Courses
          </Link>
          <Link href="/registration/register" className="btn btn-primary">
            Go to Registration
          </Link>
        </div>
      </section>
    </div>
  );
}
