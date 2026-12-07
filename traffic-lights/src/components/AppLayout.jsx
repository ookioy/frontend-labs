import { NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";
import "./AppLayout.css";

function AppLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-5xl flex-wrap gap-2 px-3 py-2 sm:px-6">
          <NavLink
            to="/"
            end
            className="btn btn-ghost text-base sm:text-lg"
            aria-label="На головну сторінку"
          >
            Traffic Lights
          </NavLink>
          <nav className="ml-auto flex flex-wrap justify-end gap-1" aria-label="Головна навігація">
            {[
              ["/traffic-light", "Світлофор"],
              ["/stats", "Статистика"],
              ...(isAuthenticated
                ? [
                    ["/control", "Керування"],
                    ["/f1-traffic-light", "Світлофор F1"],
                  ]
                : [["/login", "Увійти"]]),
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
            {isAuthenticated && (
              <>
                <span className="btn btn-ghost btn-sm no-animation">
                  {user.name}
                </span>
                <button
                  type="button"
                  className="btn btn-error btn-outline btn-sm"
                  onClick={handleLogout}
                >
                  Вийти
                </button>
              </>
            )}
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
