import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import TrafficLightPage from "./pages/TrafficLightPage";
import StatsPage from "./pages/StatsPage";
import NotFoundPage from "./pages/NotFoundPage";
import AppLayout from "./components/AppLayout";
import LoginPage from "./pages/LoginPage";
import ControlPage from "./pages/ControlPage";
import F1TrafficLightPage from "./pages/F1TrafficLightPage";
import RequireAuth from "./auth/RequireAuth";

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/traffic-light" element={<TrafficLightPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/control" element={<ControlPage />} />
          <Route
            path="/f1-traffic-light"
            element={<F1TrafficLightPage />}
          />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;