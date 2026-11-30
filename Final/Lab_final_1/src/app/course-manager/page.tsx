"use client";

import { FormEvent, useEffect, useState } from "react";
import { CourseCard } from "./components/CourseCard";
import { Header } from "./components/Header";
import type { Course } from "./types";

const initialCourses: Course[] = [
  { id: 1, name: "Web Technologies", students: 40 },
  { id: 2, name: "Data Structures", students: 35 },
  { id: 3, name: "Machine Learning", students: 0 },
];

export default function CourseManagerPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [newCourseName, setNewCourseName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showList, setShowList] = useState(true);
  const [inputError, setInputError] = useState("");

  useEffect(() => {
    document.title = `Courses: ${courses.length}`;
  }, [courses.length]);

  const handleAddCourse = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = newCourseName.trim();

    if (!trimmedName) {
      setInputError("Please enter a course name before adding.");
      return;
    }

    const nextId = courses.reduce((maxId, course) => Math.max(maxId, course.id), 0) + 1;
    const newCourse: Course = {
      id: nextId,
      name: trimmedName,
      students: 0,
    };

    setCourses([...courses, newCourse]);
    setNewCourseName("");
    setInputError("");
  };

  const handleAddStudent = (id: number) => {
    setCourses((prevCourses) =>
      prevCourses.map((course) =>
        course.id === id ? { ...course, students: course.students + 1 } : course,
      ),
    );
  };

  const handleDeleteCourse = (id: number) => {
    setCourses((prevCourses) => prevCourses.filter((course) => course.id !== id));
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(normalizedQuery),
  );
  const popularCount = courses.filter((course) => course.students >= 40).length;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <main className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <Header totalCourses={courses.length} popularCount={popularCount} />

        {/* Add course form + Hide/Show toggle */}
        <section aria-label="Course controls" className="mt-6 space-y-3">
          <form onSubmit={handleAddCourse} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={newCourseName}
              onChange={(event) => {
                setNewCourseName(event.target.value);
                if (inputError) setInputError("");
              }}
              placeholder="New course name"
              aria-label="New course name"
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-[0.98]"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setShowList((prev) => !prev)}
                className="cursor-pointer rounded-lg border border-slate-300 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 active:scale-[0.98]"
              >
                {showList ? "Hide" : "Show"}
              </button>
            </div>
          </form>

          {inputError && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {inputError}
            </p>
          )}

          {/* Extra Challenge #3: Search box */}
          <div className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search courses by name..."
              aria-label="Search courses"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 focus:outline-none"
            />
          </div>
        </section>

        {/* Course list */}
        <section aria-label="Course list" className="mt-6">
          {showList ? (
            courses.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <p className="text-sm font-medium text-slate-600">No courses yet</p>
                <p className="mt-1 text-xs text-slate-400">
                  Type a course name above and click Add to create one.
                </p>
              </div>
            ) : filteredCourses.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                <p className="text-sm font-medium text-slate-600">
                  No courses match &ldquo;{searchQuery.trim()}&rdquo;
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-2 cursor-pointer text-xs font-semibold text-indigo-600 hover:underline"
                >
                  Clear search
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    name={course.name}
                    students={course.students}
                    onAddStudent={() => handleAddStudent(course.id)}
                    onDelete={() => handleDeleteCourse(course.id)}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
              Course list is hidden. Click <strong className="text-slate-700">Show</strong> to view{" "}
              {courses.length} {courses.length === 1 ? "course" : "courses"}.
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
