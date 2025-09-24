"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();

    // Use FormData for file upload
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("password_confirmation", password);
    if (avatar) formData.append("avatar", avatar);

    const res = await fetch("http://localhost:3000/api/v1/signup", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      setMessage("Signup successful");
      router.push("/login");
    } else {
      const data = await res.json();
      setMessage(data.errors ? data.errors.join(", ") : "Signup failed");
    }
  }

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: "#f0f4f8",
      }}
    >
      <h1 style={{ fontSize: "2.5rem", color: "#333", marginBottom: "2rem" }}>
        Signup
      </h1>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          width: "300px",
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          style={{ padding: "0.8rem", borderRadius: "0.5rem", border: "1px solid #ccc" }}
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{ padding: "0.8rem", borderRadius: "0.5rem", border: "1px solid #ccc" }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          style={{ padding: "0.8rem", borderRadius: "0.5rem", border: "1px solid #ccc" }}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setAvatar(e.target.files[0])}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#0070f3",
            color: "white",
            padding: "0.8rem",
            borderRadius: "0.5rem",
            border: "none",
            cursor: "pointer",
          }}
        >
          Signup
        </button>
      </form>
      {message && <p style={{ marginTop: "1rem", color: "#333" }}>{message}</p>}
    </main>
  );
}
