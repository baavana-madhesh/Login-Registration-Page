import { useState } from "react";
import "./App.css";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Dashboard from "./components/Dashboard";

const API =process.env.REACT_APP||"https://login-registration-page.onrender.com";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  /* ---------------- REGISTER ---------------- */
  const register = async () => {
    try {
      if (!form.name || !form.email || !form.password) {
        alert("Please fill all fields");
        return;
      }

      const res = await axios.post(`${API}/register`, form);
      alert(res.data.message || "Registration Successful");

      setIsLogin(true);
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      console.error("Registration error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Registration Failed");
    }
  };

  /* ---------------- LOGIN ---------------- */
  const login = async () => {
    try {
      if (!form.email || !form.password) {
        alert("Please fill all fields");
        return;
      }

      const res = await axios.post(`${API}/login`, form);

      // Save JWT token
      localStorage.setItem("token", res.data.token);

      alert(res.data.message || "Login Successful");
      setIsLoggedIn(true);
      setForm({ name: "", email: "", password: "" });
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  /* ---------------- AFTER LOGIN ---------------- */
  if (isLoggedIn) {
    return <Dashboard setIsLoggedIn={setIsLoggedIn} />;
  }

  /* ---------------- AUTH UI ---------------- */
  return (
    <div className="app-bg">
      <div className="card auth-card shadow">
        {isLogin ? (
          <>
            <h3 className="text-center mb-4">Login</h3>

            <input
              className="form-control mb-3"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              className="form-control mb-3"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button onClick={login} className="btn btn-primary w-100">
              Login
            </button>

            <p className="text-center mt-3">
              Don’t have an account?{" "}
              <span className="link" onClick={() => setIsLogin(false)}>
                Register
              </span>
            </p>
          </>
        ) : (
          <>
            <h3 className="text-center mb-3">Register</h3>

            <input
              className="form-control mb-2"
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="form-control mb-2"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              className="form-control mb-3"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <button onClick={register} className="btn btn-success w-100">
              Register
            </button>

            <p className="text-center mt-3">
              Already have an account?{" "}
              <span className="link" onClick={() => setIsLogin(true)}>
                Login
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
