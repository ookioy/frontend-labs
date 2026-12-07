import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../auth/AuthContext";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    const success = login({ username, password });
    if (!success) {
      setError("Неправильне ім'я користувача або пароль.");
      return;
    }

    const from = location.state?.from?.pathname ?? "/control";
    navigate(from, { replace: true });
  };

  return (
    <div className="mx-auto max-w-md">
      <form
        onSubmit={handleSubmit}
        className="card bg-base-100 shadow-sm"
      >
        <fieldset className="card-body gap-4">
          <legend className="card-title">Вхід</legend>
          <label className="label" htmlFor="username">
            Ім'я користувача
          </label>
          <input
            id="username"
            className="input w-full"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />

          <label className="label" htmlFor="password">
            Пароль
          </label>
          <input
            id="password"
            className="input w-full"
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          {error && (
            <div role="alert" className="alert alert-error">
              <span>{error}</span>
            </div>
          )}

          <button className="btn btn-primary" type="submit">
            Увійти
          </button>
        </fieldset>
      </form>
    </div>
  );
}

export default LoginPage;
