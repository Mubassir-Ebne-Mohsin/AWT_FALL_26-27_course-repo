"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { events } from "../data";

interface FormValues {
  name: string;
  studentId: string;
  email: string;
  event: string;
}

interface FormErrors {
  name?: string;
  studentId?: string;
  email?: string;
  event?: string;
}

function RegisterFormContent() {
  const searchParams = useSearchParams();
  const requestedEvent = searchParams.get("event") ?? "";
  const preselectedEvent = events.some(
    (item) => item.title === requestedEvent && item.booked < item.seats
  )
    ? requestedEvent
    : "";

  const [formValues, setFormValues] = useState<FormValues>({
    name: "",
    studentId: "",
    email: "",
    event: preselectedEvent,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formValues.name.trim()) {
      nextErrors.name = "Full name is required.";
    }
    if (!formValues.studentId.trim()) {
      nextErrors.studentId = "AIUB Student ID is required.";
    }
    if (!formValues.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formValues.event) {
      nextErrors.event = "Please choose an event.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(null);
      return;
    }

    setErrors({});
    setSubmitted({
      name: formValues.name.trim(),
      studentId: formValues.studentId.trim(),
      email: formValues.email.trim(),
      event: formValues.event,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrors({});
    setFormValues({
      name: "",
      studentId: "",
      email: "",
      event: "",
    });
  };

  const matchedEvent = submitted
    ? events.find((item) => item.title === submitted.event)
    : null;

  const baseInputClasses =
    "mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2";
  const normalBorderClasses = "border-slate-300 focus:border-blue-500 focus:ring-blue-500";
  const errorBorderClasses = "border-red-500 focus:border-red-500 focus:ring-red-500";

  return (
    <div className="py-4">
      <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-lg md:p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Event Registration
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Book your seat for AIUB Tech Fest 2026.
          </p>
        </div>

        {submitted ? (
          <div
            role="status"
            className="space-y-4 rounded-xl border border-green-200 bg-green-50 p-6 text-green-800"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2.2}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-green-900">
                  Registration Successful!
                </h2>
                <p className="mt-1 text-sm text-green-800">
                  You are registered for{" "}
                  <span className="font-bold">{submitted.event}</span>.
                </p>
              </div>
            </div>

            <div className="space-y-1.5 rounded-lg border border-green-200 bg-white/80 p-4 text-sm text-green-900">
              <p>
                <span className="font-semibold">Event:</span> {submitted.event}
              </p>
              {matchedEvent && (
                <p>
                  <span className="font-semibold">Schedule:</span>{" "}
                  {matchedEvent.date}, 2026 &middot; {matchedEvent.venue}
                </p>
              )}
              <p>
                <span className="font-semibold">Participant:</span>{" "}
                {submitted.name} ({submitted.studentId})
              </p>
              <p>
                <span className="font-semibold">Email:</span> {submitted.email}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="cursor-pointer rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-800"
              >
                Register Another Event
              </button>
              <Link
                href="/techfest/events"
                className="rounded-lg border border-green-300 bg-white px-4 py-2 text-sm font-semibold text-green-800 transition-colors hover:bg-green-100"
              >
                Back to Events
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-slate-700"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formValues.name}
                onChange={(e) => handleFieldChange("name", e.target.value)}
                placeholder="Enter your full name"
                aria-invalid={Boolean(errors.name)}
                className={`${baseInputClasses} ${
                  errors.name ? errorBorderClasses : normalBorderClasses
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="studentId"
                className="block text-sm font-semibold text-slate-700"
              >
                AIUB Student ID
              </label>
              <input
                id="studentId"
                name="studentId"
                type="text"
                value={formValues.studentId}
                onChange={(e) => handleFieldChange("studentId", e.target.value)}
                placeholder="e.g. 22-46123-1"
                aria-invalid={Boolean(errors.studentId)}
                className={`${baseInputClasses} ${
                  errors.studentId ? errorBorderClasses : normalBorderClasses
                }`}
              />
              {errors.studentId && (
                <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-slate-700"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formValues.email}
                onChange={(e) => handleFieldChange("email", e.target.value)}
                placeholder="e.g. student@aiub.edu"
                aria-invalid={Boolean(errors.email)}
                className={`${baseInputClasses} ${
                  errors.email ? errorBorderClasses : normalBorderClasses
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="event"
                className="block text-sm font-semibold text-slate-700"
              >
                Select Event
              </label>
              <select
                id="event"
                name="event"
                value={formValues.event}
                onChange={(e) => handleFieldChange("event", e.target.value)}
                aria-invalid={Boolean(errors.event)}
                className={`${baseInputClasses} bg-white ${
                  errors.event ? errorBorderClasses : normalBorderClasses
                }`}
              >
                <option value="">-- Choose an event --</option>
                {events.map((item) => {
                  const isFull = item.booked >= item.seats;
                  return (
                    <option
                      key={item.id}
                      value={item.title}
                      disabled={isFull}
                    >
                      {item.title} ({item.date}
                      {isFull ? " - Sold out" : ""})
                    </option>
                  );
                })}
              </select>
              {errors.event && (
                <p className="mt-1 text-sm text-red-600">{errors.event}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Complete Registration
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function TechFestRegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-lg">
          Loading registration form...
        </div>
      }
    >
      <RegisterFormContent />
    </Suspense>
  );
}
