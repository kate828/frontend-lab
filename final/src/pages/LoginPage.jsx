import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { useAuth } from '../auth/AuthContext';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname ?? '/control';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const success = login({ username, password });

    if (!success) {
      setError("Неправильне ім'я користувача або пароль.");
      return;
    }

    navigate(from, { replace: true });
  }

  return (
    <div className="mx-auto max-w-md">
      <form onSubmit={handleSubmit} className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-4 text-left">
          <fieldset className="fieldset gap-3">
            <legend className="fieldset-legend text-xl font-bold">Вхід у систему</legend>

            <p className="text-sm text-base-content/70">
              Увійдіть, щоб отримати доступ до сторінки керування світлофором та збереження
              сигналу на сервері.
            </p>

            <div className="flex flex-col gap-1">
              <label className="label font-medium" htmlFor="username">
                Ім&apos;я користувача
              </label>
              <input
                id="username"
                className="input input-bordered w-full"
                name="username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="label font-medium" htmlFor="password">
                Пароль
              </label>
              <input
                id="password"
                className="input input-bordered w-full"
                type="password"
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </fieldset>

          {error && (
            <div role="alert" className="alert alert-error text-sm">
              <span>{error}</span>
            </div>
          )}

          <button className="btn btn-primary w-full" type="submit">
            Увійти
          </button>

          <div className="rounded-lg border border-base-200 bg-base-200/50 p-3 text-xs text-base-content/70">
            Навчальні облікові дані для перевірки: логін{' '}
            <code className="font-mono font-semibold">student</code>, пароль{' '}
            <code className="font-mono font-semibold">traffic</code>.
          </div>
        </div>
      </form>
    </div>
  );
}