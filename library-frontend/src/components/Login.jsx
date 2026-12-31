import { useMutation } from "@apollo/client/react";
import { useState } from "react";
import { LOG_IN } from "../queries";

function Login({ show, setToken, onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [login, { error }] = useMutation(LOG_IN, {
    onCompleted: (data) => {
      const token = data?.login.value;
      localStorage.setItem("library-user-token", token);
      setToken(token);
      onLoginSuccess();
    },
  });

  function submit(event) {
    event.preventDefault();

    // TODO: Implement login mutation
    login({ variables: { username, password } });

    setUsername("");
    setPassword("");
  }

  if (!show) return null;

  return (
    <div>
      <h2>Login</h2>
      {error && <p role="alert">Login failed</p>}
      <form onSubmit={submit}>
        <div>
          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
        </div>

        <div>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
