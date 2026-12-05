import { NavLink, Outlet } from "react-router";
import "./AppLayout.css";

function AppLayout() {
  return (
    <div className="app-layout">
      <header className="app-layout__header">
        <nav className="app-layout__nav" aria-label="Головна навігація">
          <NavLink to="/" end>
            Головна
          </NavLink>
          <NavLink to="/traffic-light">
            Світлофор
          </NavLink>
          <NavLink to="/stats">
            Статистика
          </NavLink>
        </nav>
      </header>
      <main className="app-layout__content">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
