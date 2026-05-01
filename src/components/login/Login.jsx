import { useState } from "react";
import "./login.css";

function Login() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    
    e.preventDefault();

    if (!form.name || !form.email || !form.phone) {
      setError("Hammasini to‘ldiring!");
      return;
    }

    setError("");

    // 🔥 eski userlar
    const oldUsers = JSON.parse(localStorage.getItem("users")) || [];

    // 🔥 yangi user qo‘shish
    const updated = [...oldUsers, form];

    localStorage.setItem("users", JSON.stringify(updated));

    alert("Ro'yxatdan o'tdi ✔");

    setForm({ name: "", email: "", phone: "" });
  };

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Register</h2>

        {error && <p className="error">{error}</p>}

        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Login;