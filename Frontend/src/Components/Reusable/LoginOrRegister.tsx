import React from "react";

export default function LoginOrRegister(props: {
  title: string;
  subtitle: string;
  handleSubmit: (e: React.FormEvent) => void;
  showUsername: boolean;
  showConfirmPassword: boolean;
  buttonLabel: string;
  buttonIcon: string;
  promptText: string;
  promptLinkText: string;
  promptLink: string;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  username?: string;
  setUsername?: React.Dispatch<React.SetStateAction<string>>;
  password: string;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
  confirmPassword?: string;
  setConfirmPassword?: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <div className={props.showConfirmPassword ? "register-form-container" : "login-form-container"}>
      <form
        className="login-form"
        onSubmit={(e) => {
          props.handleSubmit(e);
        }}
      >
        <h2 className="login-title">{props.title}</h2>
        <p className="login-subtitle">{props.subtitle}</p>
        <div className="form-group">
          <label htmlFor="email" className="form-label"><span role="img" aria-label="email">📧</span>{" "}Email</label>
          <input
            value={props.email}
            onChange={(e) => props.setEmail(e.target.value)}
            type="email"
            id="email"
            name="email"
            required
            className="form-input"
            placeholder="Enter your email"
            autoComplete="email"
          />
        </div>
        {props.showUsername && (
          <div className="form-group">
            <label htmlFor="username" className="form-label"><span role="img" aria-label="username">👤</span>{" "}Username</label>
            <input
              value={props.username}
              onChange={(e) => props.setUsername?.(e.target.value)}
              type="text"
              id="username"
              name="username"
              required
              className="form-input"
              placeholder="Enter your username"
              autoComplete="username"
            />
          </div>
        )}
        <div className="form-group">
          <label htmlFor="password" className="form-label"><span role="img" aria-label="password">🔒</span>{" "}Password</label>
          <input
            value={props.password}
            onChange={(e) => props.setPassword(e.target.value)}
            type="password"
            id="password"
            name="password"
            required
            className="form-input"
            placeholder="Enter your password"
            autoComplete={props.showConfirmPassword ? "new-password" : "current-password"}
          />
        </div>
        {props.showConfirmPassword && (
          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label"><span role="img" aria-label="confirm password">✅</span>{" "}Confirm Password</label>
            <input
              value={props.confirmPassword}
              onChange={(e) => props.setConfirmPassword?.(e.target.value)}
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              required
              className="form-input"
              placeholder="Confirm your password"
              autoComplete="new-password"
            />
          </div>
        )}
        <button
          type="submit"
          className={props.email && props.password && (props.confirmPassword ?? true) && (props.username ?? true) ? "login-button" : "disabled-button"}
        >
          {props.loading ? (
            <>
              <span className="loading-spinner" role="img" aria-label="loading">⏳</span>{" "}Loading...
            </>
          ) : (
            <>
              <span role="img" aria-label={props.buttonLabel.toLowerCase()}>{props.buttonIcon}</span>{" "}{props.buttonLabel}
            </>
          )}
        </button>
      </form>
      <div className="register-prompt">
        <p>
          {props.promptText}{" "}<a href={props.promptLink} className="register-link">{props.promptLinkText}</a>
        </p>
        <p>Redirect to <a href="/User/Home">Home</a></p>
      </div>
    </div>
  );
}