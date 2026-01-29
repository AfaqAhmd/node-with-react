import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const fullName = `${user?.fName || ""} ${user?.lName || ""}`.trim();

  const onLogout = () => {
    signOut();
    navigate("/signin");
  };

  return (
    <div style={{ maxWidth: 520, margin: "40px auto" }}>
      <h2>Dashboard</h2>

      <div style={{ marginTop: 14, padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
        <p><b>Signed in as</b></p>
        <p>Name, {fullName || "Unknown"}</p>
        <p>Email, {user?.email || "Unknown"}</p>
      </div>

      <button onClick={onLogout} style={{ marginTop: 16 }}>
        Logout
      </button>
    </div>
  );
}
