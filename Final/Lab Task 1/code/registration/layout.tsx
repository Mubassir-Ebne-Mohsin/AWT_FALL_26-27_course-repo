import Link from "next/link";
import "./registration.css";

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="reg-wrapper">
      <header className="reg-navbar">
        <div className="reg-navbar-inner">
          <Link href="/registration" className="reg-brand">
            AIUB Course Registration
          </Link>
          <nav className="reg-nav-links" aria-label="Main navigation">
            <Link href="/registration" className="reg-nav-link">
              Home
            </Link>
            <Link href="/registration/courses" className="reg-nav-link">
              Courses
            </Link>
            <Link href="/registration/courses/CSC-2106" className="reg-nav-link">
              Course Detail
            </Link>
            <Link href="/registration/register" className="reg-nav-link">
              Register
            </Link>
          </nav>
        </div>
      </header>
      <main className="reg-main">{children}</main>
    </div>
  );
}
