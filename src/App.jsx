import { useCallback, useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import { useLocalStorage } from "./hooks/useLocalStorage";
import About from "./pages/About";
import CreateEvent from "./pages/CreateEvent";
import EventDetail from "./pages/EventDetail";
import EventList from "./pages/EventList";
import NotFound from "./pages/NotFound";

export default function App() {
  const [customEvents, setCustomEvents] = useLocalStorage("eventhub_events", []);
  const [seededEvents, setSeededEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");

    fetch("/events.json", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load events (${res.status})`);
        return res.json();
      })
      .then((data) => {
        setSeededEvents(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Could not load events. Please try again.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [retryTick]);

  const handleRetry = useCallback(() => {
    setRetryTick((n) => n + 1);
  }, []);

  const handleCreateEvent = useCallback(
    (newEvent) => {
      setCustomEvents((prev) => [newEvent, ...prev]);
    },
    [setCustomEvents]
  );

  const events = [...customEvents, ...seededEvents];

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <EventList
                events={events}
                loading={loading}
                error={error}
                onRetry={handleRetry}
              />
            }
          />
          <Route
            path="/events/:id"
            element={
              <EventDetail events={events} loading={loading} error={error} />
            }
          />
          <Route
            path="/create"
            element={<CreateEvent onCreateEvent={handleCreateEvent} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
