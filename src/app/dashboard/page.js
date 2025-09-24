"use client";
import { useEffect, useState } from "react";
import { fetchWithAuth } from "../auth";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      const meRes = await fetchWithAuth("http://localhost:3000/api/v1/users/me");
      if (!meRes.ok) return;
      const me = await meRes.json();
      setCurrentUser(me);

      let fetchUsers = [];
      if (me.role === "superadmin") {
        const res = await fetchWithAuth("http://localhost:3000/api/v1/users");
        if (res.ok) fetchUsers = await res.json();
      } else if (me.role === "admin") {
        const res = await fetchWithAuth("http://localhost:3000/api/v1/users");
        if (res.ok) fetchUsers = (await res.json()).filter(u => u.role === "user" || u.id === me.id);
      } else fetchUsers = [me];

      setUsers(fetchUsers);
    }
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure?")) return;
    const res = await fetchWithAuth(`http://localhost:3000/api/v1/users/${id}`, { method: "DELETE" });
    if (res.ok) setUsers(users.filter(u => u.id !== id));
  };

  if (!currentUser) return <p style={{ textAlign: "center", marginTop: "2rem" }}>Loading...</p>;

  return (
    <main style={{ minHeight: "100vh", background: "#f0f4f8", padding: "2rem", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1.5rem", color: "#333" }}>Dashboard</h1>
      <table style={{ borderCollapse: "collapse", width: "90%", maxWidth: "800px" }}>
        <thead style={{ backgroundColor: "#d9e1f2" }}>
          <tr>
            {["Profile", "ID", "Name", "Email", "Role", "Actions"].map(h => (
              <th key={h} style={{ padding: "0.5rem", border: "1px solid #ccc" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} style={{ textAlign: "center", borderBottom: "1px solid #ccc" }}>
              <td>
                {u.avatar_url ? (
                  <img src={u.avatar_url} style={{ width: "40px", height: "40px", borderRadius: "50%" }} />
                ) : (
                  <div style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    backgroundColor: "black", color: "white",
                    display: "flex", justifyContent: "center", alignItems: "center",
                    fontWeight: "bold"
                  }}>
                    {u.name ? u.name.charAt(0).toUpperCase() : "U"}
                  </div>
                )}
              </td>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                {(currentUser.role === "superadmin" || (currentUser.role === "admin" && (u.role === "user" || u.id === currentUser.id)) || currentUser.id === u.id) && 
                  <button onClick={() => router.push(`/dashboard/view/${u.id}`)} style={btnStyle("#0070f3")}>View</button>}
                {(currentUser.role === "superadmin" || (currentUser.role === "admin" && (u.role === "user" || u.id === currentUser.id)) || currentUser.id === u.id) &&
                  <button onClick={() => router.push(`/dashboard/edit/${u.id}`)} style={btnStyle("#ffb400")}>Edit</button>}
                {(currentUser.role === "superadmin" || (currentUser.role === "admin" && u.role === "user")) &&
                  <button onClick={() => handleDelete(u.id)} style={btnStyle("#d50000")}>Delete</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

const btnStyle = (bg) => ({
  backgroundColor: bg,
  color: "white",
  border: "none",
  padding: "0.4rem 0.8rem",
  margin: "0.2rem",
  borderRadius: "0.4rem",
  cursor: "pointer"
});
