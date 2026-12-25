import { Link } from "react-router";

export default function About() {
  return (
    <section className="container">
      <div className="card">
        <h1>About EventHub</h1>
        <p>
          Multi-page React Event App built for Dev Bootcamp Session 4 using{" "}
          <code>react-router</code>, <code>useEffect</code> data loading, and a
          controlled form with validation.
        </p>
        <p>
          Created events are persisted in <code>localStorage</code> via a custom{" "}
          <code>useLocalStorage</code> hook.
        </p>
        <Link to="/" className="btn">
          Browse events
        </Link>
      </div>
    </section>
  );
}
