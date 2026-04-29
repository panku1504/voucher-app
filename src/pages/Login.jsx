import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "staff",
  });

  const handleSubmit = () => {
    if (isRegister) {
      register(form);
      alert("Account created! Now login.");
      setIsRegister(false);
    } else {
      const success = login(form.username, form.password);
      if (success) navigate("/vouchers");
      else alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isRegister ? "Create Account" : "Login"}</h2>

        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {isRegister && (
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>
        )}

        <button onClick={handleSubmit}>
          {isRegister ? "Create Account" : "Login"}
        </button>

        <p onClick={() => setIsRegister(!isRegister)} className="toggle">
          {isRegister
            ? "Already have account? Login"
            : "Create new account"}
        </p>
      </div>
    </div>
  );
}