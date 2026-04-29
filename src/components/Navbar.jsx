import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div>
      <Link to="/vouchers">List</Link> |{" "}
      <Link to="/create">Create</Link> |{" "}
      <button onClick={logout}>Logout</button>
    </div>
  );
}