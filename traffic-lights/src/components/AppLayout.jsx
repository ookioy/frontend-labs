import { NavLink, Outlet } from "react-router";
import "./AppLayout.css";

function AppLayout() {
  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-5xl px-3 sm:px-6">
          <NavLink
            to="/"
            end
            className="btn btn-ghost text-base sm:text-lg"
            aria-label="На головну сторінку"
          >
            Traffic Lights
          </NavLink>
          <nav className="ml-auto flex gap-1" aria-label="Головна навігація">
            {[
              ["/traffic-light", "Світлофор"],
              ["/stats", "Статистика"],
            ].map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `btn btn-sm ${isActive ? "btn-primary" : "btn-ghost"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl p-3 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
