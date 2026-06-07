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
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    if (!isLogin && !form.name) {
      alert("Please enter name");
      return;
    }

    // 👉 Get existing users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      // LOGIN LOGIC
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

    } else {
      // REGISTER LOGIC
      const newUser = {
        id: Date.now(),
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("user", JSON.stringify(newUser));
    }

    // redirect
    if (form.role === "student") {
      navigate("/studentDashboard");
    } else {
      navigate("/recruiterDashboard");
    }
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center">

      <div className="card shadow p-4 login-card">

        <h2 className="text-center mb-2 text-purple">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <p className="text-center text-muted">
          {isLogin ? "Login to continue" : "Register to get started"}
        </p>

        <form onSubmit={handleSubmit}>

          {/* NAME (ONLY REGISTER) */}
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

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            className="form-control mb-3"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            className="form-control mb-3"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          {/* ROLE */}
          <select
            name="role"
            className="form-select mb-3"
            value={form.role}
            onChange={handleChange}
          >
            <option value="student">👨‍🎓 Student</option>
            <option value="recruiter">🏢 Recruiter</option>
          </select>

          {/* BUTTON */}
          <button className="btn btn-purple w-100">
            {isLogin ? "Login" : "Register"}
          </button>

        </form>

        {/* TOGGLE */}
        <p className="text-center mt-3">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            style={{ cursor: "pointer", color: "#6A0DAD", fontWeight: "bold" }}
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