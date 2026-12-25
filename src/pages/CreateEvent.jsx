import { useState } from "react";
import { useNavigate } from "react-router";

const INITIAL_FORM = {
  name: "",
  date: "",
  location: "",
  description: "",
};

function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function CreateEvent({ onCreateEvent }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function validate(values) {
    const next = {};
    const today = getTodayISO();

    if (!values.name.trim()) {
      next.name = "Event name is required.";
    } else if (values.name.trim().length < 3) {
      next.name = "Event name must be at least 3 characters.";
    }

    if (!values.date) {
      next.date = "Date is required.";
    } else if (values.date < today) {
      next.date = "Date must not be in the past.";
    }

    if (!values.location.trim()) {
      next.location = "Location is required.";
    }

    if (!values.description.trim()) {
      next.description = "Description is required.";
    } else if (values.description.trim().length < 10) {
      next.description = "Description must be at least 10 characters.";
    }

    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onCreateEvent({
      id: `local-${Date.now()}`,
      name: form.name.trim(),
      date: form.date,
      location: form.location.trim(),
      description: form.description.trim(),
    });

    setForm(INITIAL_FORM);
    navigate("/");
  }

  return (
    <section className="container">
      <div className="card form-card">
        <h1>Create Event</h1>
        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Event Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="error-text" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              name="date"
              type="date"
              min={getTodayISO()}
              value={form.date}
              onChange={handleChange}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "date-error" : undefined}
            />
            {errors.date && (
              <p id="date-error" className="error-text" role="alert">
                {errors.date}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              type="text"
              value={form.location}
              onChange={handleChange}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? "location-error" : undefined}
            />
            {errors.location && (
              <p id="location-error" className="error-text" role="alert">
                {errors.location}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="5"
              value={form.description}
              onChange={handleChange}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? "description-error" : undefined}
            />
            {errors.description && (
              <p id="description-error" className="error-text" role="alert">
                {errors.description}
              </p>
            )}
          </div>

          <button type="submit" className="btn">
            Save Event
          </button>
        </form>
      </div>
    </section>
  );
}
