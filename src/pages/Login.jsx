import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/login.css";

const Login = () => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    if (!isLogin && !form.name) {
      alert("Please enter your name");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // =========================
    // LOGIN
    // =========================
    if (isLogin) {
      // Admin Login
      if (
        form.email === "admin@talenthub.com" &&
        form.password === "admin123" &&
        form.role === "admin"
      ) {
        localStorage.setItem(
          "user",
          JSON.stringify({
            name: "Admin",
            email: "admin@talenthub.com",
            role: "admin",
          })
        );

        navigate("/adminDashboard");
        return;
      }

      // Student / Recruiter Login
      const foundUser = users.find(
        (u) =>
          u.email === form.email &&
          u.password === form.password &&
          u.role === form.role
      );

      if (!foundUser) {
        alert("Invalid credentials");
        return;
      }

      localStorage.setItem("user", JSON.stringify(foundUser));
    }

    // =========================
    // REGISTER
    // =========================
    else {
      // Prevent Admin Registration
      if (form.role === "admin") {
        alert("Admin account cannot be registered.");
        return;
      }

      const userExists = users.find(
        (u) => u.email === form.email
      );

      if (userExists) {
        alert("Email already registered");
        return;
      }

      const newUser = {
        id: Date.now(),
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      };

      users.push(newUser);

      localStorage.setItem(
        "users",
        JSON.stringify(users)
      );

      localStorage.setItem(
        "user",
        JSON.stringify(newUser)
      );
    }

    // =========================
    // REDIRECT
    // =========================
    if (form.role === "student") {
      navigate("/studentDashboard");
    } else if (form.role === "recruiter") {
      navigate("/recruiterDashboard");
    } else if (form.role === "admin") {
      navigate("/adminDashboard");
    }
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center">
      <div className="card shadow-lg p-4 login-card">
        <h2 className="text-center mb-2 text-purple">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <p className="text-center text-muted">
          {isLogin
            ? "Login to continue"
            : "Register to get started"}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              className="form-control mb-3"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />
          )}

          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <select
            name="role"
            className="form-select mb-3"
            value={form.role}
            onChange={handleChange}
          >
            <option value="student">👨‍🎓 Student</option>
            <option value="recruiter">🏢 Recruiter</option>
            <option value="admin">👑 Admin</option>
          </select>

          <button
            type="submit"
            className="btn btn-purple w-100"
          >
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="text-center mt-3">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <span
            style={{
              cursor: "pointer",
              color: "#6A0DAD",
              fontWeight: "bold",
            }}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Register" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;