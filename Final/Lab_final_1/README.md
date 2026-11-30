# Course Manager App (Lab Final 1)

A React + Next.js (TypeScript & Tailwind CSS) Course Manager web application built for the Advanced Web Technologies lab task.

## Features

### Core Requirements
- **Header Component**: Displays the `Course Manager ⚛️` heading, total course count (`Total courses: N`), and popular course count.
- **CourseCard Component**: Renders each course's name and student count via props.
- **Popular Badge (`&&`)**: Automatically shows `🔥 Popular` on any course with **40 or more students**.
- **Course List (`.map()` + `key`)**: Renders courses dynamically from React state (`useState`), initialized with Web Technologies (40), Data Structures (35), and Machine Learning (0).
- **Add Course Form**: Controlled input + `Add` button using spread (`...`) and an empty-name validation `if` guard.
- **Hide / Show Toggle**: Boolean state + ternary (`? :`) button to hide or show the course list.
- **Browser Tab Title (`useEffect`)**: Keeps the browser tab title synced to `Courses: <count>`.

### Extra Challenges
- **+1 student**: Increment a course's student count directly from its card (dynamically unlocks `🔥 Popular` at 40).
- **Delete**: Remove a course using `.filter()`.
- **Live Search**: Filter courses by name in real time.
- **Empty State**: Displays `"No courses yet"` when the course list is empty.

## Getting Started

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000/course-manager](http://localhost:3000/course-manager) in your browser.
