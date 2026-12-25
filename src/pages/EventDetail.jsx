import { Link, useNavigate, useParams } from "react-router";

export default function EventDetail({ events, loading, error }) {
  const { id } = useParams();
  const navigate = useNavigate();

  if (loading) {
    return (
      <section className="container">
        <p className="status-msg">Loading event...</p>
      </section>
    );
  }

  if (error && events.length === 0) {
    return (
      <section className="container">
        <div className="card error-box" role="alert">
          <p>{error}</p>
          <Link to="/" className="btn">
            Back to events
          </Link>
        </div>
      </section>
    );
  }

  const event = events.find((item) => String(item.id) === String(id));

  if (!event) {
    return (
      <section className="container">
        <div className="card">
          <h1>Event not found</h1>
          <p>No event matches ID &ldquo;{id}&rdquo;.</p>
          <Link to="/" className="btn">
            Back to events
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article className="container card detail-card">
      <p className="meta">
        Date: {event.date} · Place: {event.location}
      </p>
      <h1>{event.name}</h1>
      <p className="detail-body">{event.description}</p>
      <div className="actions">
        <button type="button" onClick={() => navigate("/")} className="btn">
          Back to events
        </button>
      </div>
    </article>
  );
}
