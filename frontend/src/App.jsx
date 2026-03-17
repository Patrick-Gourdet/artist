import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { Nav } from "./components/Nav.jsx";
import { Hero } from "./components/Hero.jsx";
import { EventsSection } from "./components/EventsSection.jsx";
import { MixesSection } from "./components/MixesSection.jsx";
import { AboutSection } from "./components/AboutSection.jsx";
import { BookingSection } from "./components/BookingSection.jsx";
import { Footer } from "./components/Footer.jsx";
import { LoginSection } from "./components/LoginSection.jsx";
import { ProfileSection } from "./components/ProfileSection.jsx";
import { RegisterSection } from "./components/RegisterSection.jsx";
import { AdminSection } from "./components/AdminSection.jsx";

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = window.localStorage.getItem("kronos_user");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed?.token) {
          setCurrentUser(parsed);
        }
      } catch {
        // ignore
      }
    }
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cinzel:wght@400;600;700&family=IM+Fell+English:ital@0;1&display=swap');
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body {
          background: radial-gradient(circle at top, #1a0030 0%, #050014 55%, #020008 100%);
          color: #f5e9ff;
          overflow-x: hidden;
        }

        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #050014; }
        ::-webkit-scrollbar-thumb { background: #7b2cff; }

        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes steamFloat {
          0% { transform: translateY(0) scale(1); opacity: 0.6; }
          100% { transform: translateY(-80px) scale(3); opacity: 0; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        input::placeholder, textarea::placeholder { color: #3D2B0A; }
        input:focus, textarea:focus, select:focus {
          border-color: #8B6914 !important;
          box-shadow: 0 0 0 1px #8B6914, 0 0 12px rgba(139,105,20,0.2);
        }
      `}</style>

      <Nav
        isLoggedIn={!!currentUser}
        isAdmin={!!currentUser && currentUser.role === "admin"}
      />

      <main style={{ paddingTop: "64px" }}>
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/events" element={<EventsSection />} />
          <Route path="/mixes" element={<MixesSection />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/book" element={<BookingSection />} />
          <Route
            path="/register"
            element={
              currentUser ? (
                <Navigate to="/profile" replace />
              ) : (
                <RegisterSection
                  onRegister={async ({
                    displayName,
                    email,
                    password,
                    setStatus,
                    navigate: nav,
                  }) => {
                    try {
                      const res = await fetch("/api/auth/register", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email, password, displayName }),
                      });
                      const data = await res.json();
                      if (!res.ok) {
                        setStatus({
                          type: "error",
                          text: data.error || "Registration failed.",
                        });
                        return;
                      }
                      const user = {
                        email: data.email,
                        name: data.displayName,
                        token: data.token,
                        role: data.role,
                      };
                      window.localStorage.setItem(
                        "kronos_user",
                        JSON.stringify(user),
                      );
                      setCurrentUser(user);
                      nav("/profile");
                    } catch {
                      setStatus({
                        type: "error",
                        text: "Unable to reach server.",
                      });
                    }
                  }}
                />
              )
            }
          />
          <Route
            path="/login"
            element={
              currentUser ? (
                <Navigate to="/profile" replace />
              ) : (
                <LoginSection
                  onLogin={async ({ email, password, setStatus }) => {
                    try {
                      const res = await fetch("/api/auth/login", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email, password }),
                      });
                      const data = await res.json();
                      if (!res.ok) {
                        setStatus({
                          type: "error",
                          text: data.error || "Login failed.",
                        });
                        return;
                      }
                      const user = {
                        email: data.email,
                        name: data.displayName,
                        token: data.token,
                        role: data.role,
                      };
                      window.localStorage.setItem(
                        "kronos_user",
                        JSON.stringify(user),
                      );
                      setCurrentUser(user);
                      navigate("/profile");
                    } catch {
                      setStatus({
                        type: "error",
                        text: "Unable to reach server.",
                      });
                    }
                  }}
                />
              )
            }
          />
          <Route
            path="/profile"
            element={
              currentUser ? (
                <ProfileSection
                  user={currentUser}
                  onUpdate={(profile) => {
                    const merged = { ...currentUser, profile };
                    setCurrentUser(merged);
                    window.localStorage.setItem(
                      "kronos_user",
                      JSON.stringify(merged),
                    );
                  }}
                  onLogout={() => {
                    setCurrentUser(null);
                    window.localStorage.removeItem("kronos_user");
                    navigate("/");
                  }}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/admin"
            element={
              currentUser && currentUser.role === "admin" ? (
                <AdminSection />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
