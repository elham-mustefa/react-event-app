import { useState } from "react";
import { Link } from "react-router";

export default function EventList({ events, loading, error, onRetry }) {
  const [query, setQuery] = useState("");

  const filtered = events.filter((ev) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      ev.name.toLowerCase().includes(q) ||
      ev.location.toLowerCase().includes(q) ||
      ev.description.toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <section className="container">
        <p className="status-msg">Loading events...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container">
        <div className="card error-box" role="alert">
          <p>{error}</p>
          <button type="button" onClick={onRetry} className="btn">
            Retry
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container">
      <div className="page-header">
        <h1>Upcoming Events</h1>
        <Link to="/create" className="btn">
          + Create Event
        </Link>
      </div>

      <div className="search-row">
        <label htmlFor="event-search" className="sr-only">
          Search events
        </label>
        <input
          id="event-search"
          type="search"
          placeholder="Search by name, location, or details..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="card">
          <p>No events found.</p>
        </div>
      ) : (
        <ul className="event-grid">
          {filtered.map((ev) => (
            <li key={ev.id} className="card event-card">
              <p className="meta">
                {ev.date} · {ev.location}
              </p>
              <h2>
                <Link to={`/events/${ev.id}`}>{ev.name}</Link>
              </h2>
              <p className="excerpt">{ev.description}</p>
              <Link to={`/events/${ev.id}`} className="read-more">
                View details →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
