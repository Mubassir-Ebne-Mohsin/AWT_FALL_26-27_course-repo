import type { Course } from "../data";

interface CourseRowProps {
  course: Course;
  maxSeats: number;
  onTake: (course: Course) => void;
}

export default function CourseRow({
  course,
  maxSeats,
  onTake,
}: CourseRowProps) {
  const isFull = course.enrolled >= maxSeats;
  const seatsLeft = maxSeats - course.enrolled;

  return (
    <tr>
      <td className="course-code-text">{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td>
        {course.enrolled} / {maxSeats}
      </td>
      <td>
        {isFull ? (
          <span className="badge badge-full">FULL</span>
        ) : (
          <span className="badge badge-open">{seatsLeft} seats left</span>
        )}
      </td>
      <td>
        <button
          type="button"
          className="btn btn-take"
          onClick={() => onTake(course)}
        >
          Take
        </button>
      </td>
    </tr>
  );
}
