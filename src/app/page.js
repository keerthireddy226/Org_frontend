"use client";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        background: "#f0f4f8", // light background
      }}
    >
      <h1 style={{ fontSize: "3rem", color: "#333", marginBottom: "2rem" }}>
        Welcome to Organisations App
      </h1>
      <div style={{ display: "flex", gap: "2rem" }}>
        <button
          onClick={() => router.push("/login")}
          style={{
            backgroundColor: "#0070f3",
            color: "white",
            padding: "1rem 2rem",
            borderRadius: "9999px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Login
        </button>
        <button
          onClick={() => router.push("/signup")}
          style={{
            backgroundColor: "#00c853",
            color: "white",
            padding: "1rem 2rem",
            borderRadius: "9999px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Signup
        </button>
      </div>
    </main>
  );
}
