"use client";
import { useEffect, useState } from "react";
import { fetchWithAuth } from "../../../auth";
import { useRouter, useParams } from "next/navigation";

export default function ViewUser() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchUser() {
      const res = await fetchWithAuth(`http://localhost:3000/api/v1/users/${id}`);
      if (res.ok) setUser(await res.json());
    }
    fetchUser();
  }, [id]);

  if (!user) return <p style={{ textAlign: "center" }}>Loading...</p>;

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#f0f4f8"
    }}>
      <h1 style={{ fontSize: "1.8rem", marginBottom: "1rem" }}>User Profile</h1>

      <div style={{
        padding: "1rem 2rem",
        background: "#fff",
        borderRadius: "0.5rem",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        {/* Avatar */}
        {user.avatar_url ? (
          <img src={user.avatar_url} style={{ width: "60px", height: "60px", borderRadius: "50%", marginBottom: "1rem" }} />
        ) : (
          <div style={{
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            backgroundColor: "black",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "1.5rem",
            fontWeight: "bold",
            marginBottom: "1rem"
          }}>
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
        )}

        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>

      <button
        onClick={() => router.push("/dashboard")}
        style={{
          marginTop: "1rem",
          padding: "0.4rem 0.8rem",
          borderRadius: "0.3rem",
          border: "none",
          background: "#607d8b",
          color: "white",
          cursor: "pointer"
        }}
      >
        Back
      </button>
    </main>
  );
}
