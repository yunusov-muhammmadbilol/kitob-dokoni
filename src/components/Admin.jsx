import { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./admin.css";

function Admin() {
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  // 🔐 AUTH
  const [isAuth, setIsAuth] = useState(false);
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  const [attempts, setAttempts] = useState(0);
  const [blockedUntil, setBlockedUntil] = useState(0);

  const ADMIN_PASSWORD = "947617611"; // 🔥 o‘zgartir

  useEffect(() => {
    const auth = localStorage.getItem("auth");
    if (!auth) {
      window.location.href = "/login";
      return;
    }

    setUsers(JSON.parse(localStorage.getItem("users")) || []);
    setOrders(JSON.parse(localStorage.getItem("orders")) || []);
  }, []);

  // 🔐 LOGIN
  const handleLogin = () => {
    const now = Date.now();

    if (blockedUntil > now) {
      const sec = Math.ceil((blockedUntil - now) / 1000);
      setError(`⛔ ${sec} sekund kuting`);
      return;
    }

    if (password !== ADMIN_PASSWORD) {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);

      if (newAttempts >= 3) {
        setBlockedUntil(now + 60000);
        setAttempts(0);
        setError("⛔ 1 minutga bloklandingiz!");
      } else {
        setError(`❌ Noto‘g‘ri parol (${newAttempts}/3)`);
      }
      return;
    }

    setIsAuth(true);
    setError("");
  };

  // 🔄 refresh bo‘lsa yana parol so‘rasin
  useEffect(() => {
    setIsAuth(false);
  }, []);

  const totalIncome = orders.reduce((sum, item) => {
    return sum + Number(item.price || 0);
  }, 0);

  const deleteUser = (index) => {
    const updated = [...users];
    updated.splice(index, 1);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  const deleteOrder = (index) => {
    const updated = [...orders];
    updated.splice(index, 1);
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  // 🔐 LOGIN UI
  if (!isAuth) {
    return (
      <div className="login-box">
        <h2>🔐 Admin Panel</h2>

        <div className="input-group">
          <input
            type={showPass ? "text" : "password"}
            placeholder="Parolni kiriting..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span className="eye" onClick={() => setShowPass(!showPass)}>
            {showPass ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        <button onClick={handleLogin}>Kirish</button>

        {error && <p className="error">{error}</p>}
      </div>
    );
  }

  // ✅ ADMIN PANEL
  return (
    <div className="admin-container">
      <h1 className="title">📊 Admin Dashboard</h1>

      <div className="stats">
        <div className="stat-card">
          <h3>👥 Users</h3>
          <p>{users.length}</p>
        </div>

        <div className="stat-card">
          <h3>🛒 Orders</h3>
          <p>{orders.length}</p>
        </div>

        <div className="stat-card">
          <h3>💰 Income</h3>
          <p>{totalIncome.toLocaleString()} so'm</p>
        </div>
      </div>

      <h2>👤 Users</h2>
      {users.map((u, i) => (
        <div key={i} className="card">
          <button className="delete" onClick={() => deleteUser(i)}>
            ✕
          </button>

          <p><b>Ism:</b> {u.name}</p>
          <p><b>Email:</b> {u.email}</p>
          <p><b>Phone:</b> {u.phone}</p>
        </div>
      ))}

      <h2>🛒 Orders</h2>
      {orders.map((o, i) => (
        <div key={i} className="card">
          <button className="delete" onClick={() => deleteOrder(i)}>
            ✕
          </button>

          <p><b>Kitob:</b> {o.name}</p>
          <p><b>Narx:</b> {o.price} so'm</p>
        </div>
      ))}
    </div>
  );
}

export default Admin;