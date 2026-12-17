import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import PageBanner from "../components/PageBanner.jsx";
import Icon from "../components/Icons.jsx";

export function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [role, setRole] = useState("student");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function go(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    setErr("");
    setBusy(true);
    try {
      const u = await login(f.get("email"), f.get("password"), role);
      nav(u.role === "admin" ? "/admin" : "/portal");
    } catch (x) {
      setErr(x.message);
      setBusy(false);
    }
  }
  return (
    <>
      <PageBanner
        crumb="Login"
        tag={role === "admin" ? "Admin panel" : "Student portal"}
        title={role === "admin" ? "Admin login" : "Login"}
        tone={role === "admin" ? "dark" : "red"}
        text={
          role === "admin"
            ? "Manage students, faculty, batches, fees and announcements."
            : "See your classes, study material, tests, marks and fee details in one place."
        }
      />
      <div className="wrap pgBody">
        <div className="loginBox card">
          <div className="roleTabs" role="tablist" aria-label="Login as">
            {[
              ["student", "Student", "user"],
              ["admin", "Admin", "grid"],
            ].map(([id, label, ic]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={role === id}
                className={role === id ? "on" : ""}
                onClick={() => setRole(id)}
              >
                <Icon name={ic} size={18} />
                {label}
              </button>
            ))}
          </div>
          <form className="form" onSubmit={go}>
            <label>
              {role === "admin" ? "Admin email" : "Student ID or email"}
              <input name="email" required autoComplete="username" />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
              />
            </label>
            <button className="btn lg" disabled={busy}>
              {busy ? "Logging in…" : `Log in as ${role}`}
            </button>
            {err && (
              <p className="err" role="alert">
                {err}
              </p>
            )}
            <p className="muted small">
              Demo mode: any ID and password works. Choose Student or Admin
              above.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
