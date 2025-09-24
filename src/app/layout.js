"use client";
import { useRouter } from "next/navigation";

export default function RootLayout({ children }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove auth token
    router.push("/login"); // redirect to login
  };

  return (
    <html lang="en">
      <body>
        <header style={{ display: "flex", justifyContent: "flex-end", padding: "1rem", background: "#607d8b" }}>
          <button 
            onClick={handleLogout} 
            style={{ background: "#f44336", color: "white", border: "none", padding: "0.4rem 0.8rem", borderRadius: "0.3rem", cursor: "pointer" }}
          >
            Logout
          </button>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
