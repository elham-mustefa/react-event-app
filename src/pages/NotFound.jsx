import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="container">
      <div className="card">
        <h1>404 — Page Not Found</h1>
        <p>The requested route does not exist.</p>
        <Link to="/" className="btn">
          Go home
        </Link>
      </div>
    </section>
  );
}
