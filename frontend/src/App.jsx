
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";

import AdminLogin from "./admin/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";

import { verifyAdmin, adminLogout } from "./services/adminApi";

import "./styles/global.css";

function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(
    window.location.pathname === "/admin"
  );

  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const handleNavigation = () => {
      setIsAdminRoute(window.location.pathname === "/admin");
    };

    window.addEventListener("popstate", handleNavigation);

    return () => {
      window.removeEventListener("popstate", handleNavigation);
    };
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      setChecking(false);
      return;
    }

    let active = true;

    async function checkAdmin() {
      setChecking(true);

      try {
        const loggedInAdmin = await verifyAdmin();

        if (active) {
          setAdmin(loggedInAdmin);
        }
      } catch (error) {
        if (active) {
          setAdmin(null);
        }
      } finally {
        if (active) {
          setChecking(false);
        }
      }
    }

    checkAdmin();

    return () => {
      active = false;
    };
  }, [isAdminRoute]);

  function handleLoginSuccess(loggedInAdmin) {
    setAdmin(loggedInAdmin);
  }

  function handleLogout() {
    adminLogout();
    setAdmin(null);
  }

  // Admin section
  if (isAdminRoute) {
    if (checking) {
      return <div className="admin-loading">Checking authentication...</div>;
    }

    if (!admin) {
      return <AdminLogin onLoginSuccess={handleLoginSuccess} />;
    }

    return (
      <AdminDashboard
        admin={admin}
        onLogout={handleLogout}
      />
    );
  }

  // Main portfolio
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}

export default App;
