"use client";

import { useState } from "react";
import {
  initialCourses,
  MAX_CREDITS,
  MAX_SEATS,
  student,
  type Course,
} from "../data";
import CourseRow from "../components/CourseRow";
import RegisteredList from "../components/RegisteredList";

interface StatusMessage {
  type: "success" | "error";
  text: string;
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<StatusMessage | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(course: Course) {
    // Rule 1: No duplicate
    if (registered.some((c) => c.code === course.code)) {
      setMessage({
        type: "error",
        text: `You have already taken ${course.code}.`,
      });
      return;
    }

    // Rule 2: Prerequisite
    const hasAllPrereqs = course.prereq.every((p) =>
      student.completed.includes(p)
    );
    if (!hasAllPrereqs) {
      const missingPrereq = course.prereq.find(
        (p) => !student.completed.includes(p)
      );
      setMessage({
        type: "error",
        text: `Cannot take ${course.code}. Prerequisite not completed: ${missingPrereq}.`,
      });
      return;
    }

    // Rule 3: Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({
        type: "error",
        text: `${course.code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`,
      });
      return;
    }

    // Rule 4: Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${course.code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
      });
      return;
    }

    // All rules passed: immutable state updates
    setRegistered((prev) => [...prev, course]);
    setCourses((prev) =>
      prev.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled + 1 } : c
      )
    );
    setMessage({
      type: "success",
      text: `${course.code} registered successfully.`,
    });
  }

  function handleDrop(course: Course) {
    setRegistered((prev) => prev.filter((c) => c.code !== course.code));
    setCourses((prev) =>
      prev.map((c) =>
        c.code === course.code ? { ...c, enrolled: c.enrolled - 1 } : c
      )
    );
    setMessage({
      type: "success",
      text: `${course.code} dropped successfully.`,
    });
  }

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

      {message ? (
        <div
          role="status"
          className={`message-box ${
            message.type === "success" ? "message-success" : "message-error"
          }`}
        >
          {message.text}
        </div>
      ) : (
        <div className="message-box message-neutral">
          Select a course and click Take to register (maximum {MAX_CREDITS}{" "}
          credits).
        </div>
      )}

      <div className="register-grid">
        <section className="card">
          <h1 className="section-title">Offered Courses</h1>
          <div className="table-wrap">
            <table className="course-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Course Name</th>
                  <th>Cr</th>
                  <th>Prerequisite</th>
                  <th>Seats</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <CourseRow
                    key={course.code}
                    course={course}
                    maxSeats={MAX_SEATS}
                    onTake={handleTake}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <RegisteredList
          registered={registered}
          totalCredits={totalCredits}
          maxCredits={MAX_CREDITS}
          onDrop={handleDrop}
        />
      </div>
    </div>
  );
}
