import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" end className="brand">
          EventHub
        </NavLink>
        <nav aria-label="Main navigation" className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Events
          </NavLink>
          <NavLink
            to="/create"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Create Event
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            About
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
