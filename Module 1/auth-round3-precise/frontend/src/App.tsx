import { useEffect, useMemo, useState } from 'react';
import { confirmPasswordReset, login, register, requestPasswordReset } from './api/auth';

const viewOptions = ['login', 'register', 'request', 'reset'] as const;

type View = (typeof viewOptions)[number];

function getQueryToken() {
  return new URLSearchParams(window.location.search).get('token') || '';
}

function App() {
  const [view, setView] = useState<View>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [token, setToken] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const queryToken = getQueryToken();
    if (queryToken) {
      setView('reset');
      setToken(queryToken);
    }
  }, []);

  const formTitle = useMemo(() => {
    switch (view) {
      case 'register':
        return 'Create account';
      case 'request':
        return 'Request password reset';
      case 'reset':
        return 'Reset password';
      default:
        return 'Sign in with email';
    }
  }, [view]);

  const clearStatus = () => {
    setMessage('');
    setError('');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearStatus();
    setIsLoading(true);

    if (view === 'login') {
      const result = await login(email, password);
      if (result.error) {
        setError(result.error);
      } else if (result.data) {
        setMessage('Login successful. JWT token received.');
        setUserEmail(result.data.user.email);
        localStorage.setItem('authToken', result.data.token);
      }
    }

    if (view === 'register') {
      const result = await register(email, password);
      if (result.error) {
        setError(result.error);
      } else if (result.data) {
        setMessage('Account created successfully. Token acquired.');
        setUserEmail(result.data.user.email);
        localStorage.setItem('authToken', result.data.token);
      }
    }

    if (view === 'request') {
      const result = await requestPasswordReset(email);
      if (result.error) {
        setError(result.error);
      } else {
        setMessage('If the email is registered, a reset link is being sent.');
      }
    }

    if (view === 'reset') {
      if (!token) {
        setError('Missing reset token. Open the link from your email.');
      } else {
        const result = await confirmPasswordReset(token, password);
        if (result.error) {
          setError(result.error);
        } else {
          setMessage('Password updated successfully. You can now sign in.');
          setView('login');
          setPassword('');
          window.history.replaceState({}, '', window.location.pathname);
        }
      }
    }

    setIsLoading(false);
  };

  return (
    <div className="app-shell">
      <div className="card">
        <div className="brand">
          <div className="brand-icon">🔒</div>
          <div>
            <h1>Auth Round 3</h1>
            <p>Email login, bcrypt, JWT, reset via email.</p>
          </div>
        </div>

        <div className="tabs">
          {viewOptions.map((option) => (
            <button
              key={option}
              className={view === option ? 'active' : ''}
              onClick={() => {
                setView(option);
                setMessage('');
                setError('');
              }}
            >
              {option === 'login' && 'Login'}
              {option === 'register' && 'Register'}
              {option === 'request' && 'Reset request'}
              {option === 'reset' && 'Reset password'}
            </button>
          ))}
        </div>

        <h2>{formTitle}</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              placeholder="you@example.com"
            />
          </label>

          {(view === 'login' || view === 'register' || view === 'reset') && (
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="At least 8 chars, 1 uppercase, 1 number"
              />
            </label>
          )}

          <button type="submit" className="primary" disabled={isLoading}>
            {isLoading ? 'Processing...' : 'Submit'}
          </button>
        </form>

        {message && <div className="message success">{message}</div>}
        {error && <div className="message error">{error}</div>}

        {userEmail && (
          <div className="session-info">
            Logged in as <strong>{userEmail}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
