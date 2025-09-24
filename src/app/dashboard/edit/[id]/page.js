"use client";
import { useEffect, useState } from "react";
import { fetchWithAuth } from "../../../auth";
import { useRouter, useParams } from "next/navigation";

export default function EditUser() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    async function fetchUser() {
      const res = await fetchWithAuth(`http://localhost:3000/api/v1/users/${id}`);
      if (res.ok) {
        const u = await res.json();
        setName(u.name || "");          // default to empty string
        setEmail(u.email || "");        // default to empty string
        setRole(u.role || "");          // default to empty string
        if (u.avatar_url) setAvatarPreview(u.avatar_url);
      }
    }
    fetchUser();
  }, [id]);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    setAvatar(file);
    if (file) setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name || "");      // ensure non-null
    formData.append("email", email || "");
    formData.append("role", role || "");
    if (avatar) formData.append("avatar", avatar);

    const res = await fetchWithAuth(`http://localhost:3000/api/v1/users/${id}`, {
      method: "PUT",
      body: formData,
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("User updated successfully");
      if (data.avatar_url) setAvatarPreview(data.avatar_url);
      setTimeout(() => router.push("/dashboard"), 1000);
    } else {
      setMessage(data.errors ? data.errors.join(", ") : "Update failed");
    }
  };

  return (
    <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f0f4f8" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Edit User</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", background: "#fff", padding: "2rem", borderRadius: "0.5rem", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
        <input placeholder="Name" value={name || ""} onChange={e => setName(e.target.value)} style={{ padding: "0.5rem", borderRadius: "0.3rem", border: "1px solid #ccc" }}/>
        <input placeholder="Email" value={email || ""} onChange={e => setEmail(e.target.value)} style={{ padding: "0.5rem", borderRadius: "0.3rem", border: "1px solid #ccc" }}/>
        <input placeholder="Role" value={role || ""} onChange={e => setRole(e.target.value)} style={{ padding: "0.5rem", borderRadius: "0.3rem", border: "1px solid #ccc" }}/>
        
        {/* Avatar Upload */}
        <input type="file" accept="image/*" onChange={handleAvatarChange} />
        {avatarPreview && <img src={avatarPreview} style={{ width: "80px", borderRadius: "50%" }} />}

        <button type="submit" style={{ padding: "0.5rem 1rem", borderRadius: "0.3rem", border: "none", background: "#ff9800", color: "white", cursor: "pointer" }}>Update</button>
      </form>
      {message && <p style={{ marginTop: "0.5rem" }}>{message}</p>}
      <button onClick={() => router.push("/dashboard")} style={{ marginTop: "1rem", padding: "0.5rem 1rem", borderRadius: "0.3rem", border: "none", background: "#607d8b", color: "white", cursor: "pointer" }}>
        Back
      </button>
    </main>
  );
}
