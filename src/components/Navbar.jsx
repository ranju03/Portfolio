import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import "../index.css"; // Ensure styles are imported if needed specifically

const Navbar = () => {
  const [navData, setNavData] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { title: "Home", link: "#home" },
    { title: "About", link: "#about" },
    { title: "Skills", link: "#skills" },
    { title: "Projects", link: "#projects" },
    { title: "Contact", link: "#contact" },
  ];

  const toggleNav = () => setNavData(!navData);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 1000,
        padding: "20px 0",
        background: scrolled ? "rgba(10, 10, 10, 0.8)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.1)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <a href="#" style={{ textDecoration: "none" }}>
          <h2 style={{ fontSize: "1.8rem", margin: 0 }}>
            Portfolio<span style={{ color: "var(--accent-cyan)" }}>.</span>
          </h2>
        </a>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{ display: "flex", gap: "30px" }}>
          {links.map((item) => (
            <a
              key={item.title}
              href={item.link}
              className="nav-link"
              style={{
                color: "#e5e5e5",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: "500",
                position: "relative",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--accent-cyan)")}
              onMouseLeave={(e) => (e.target.style.color = "#e5e5e5")}
            >
              {item.title}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-toggle" onClick={toggleNav} style={{ cursor: "pointer", fontSize: "1.5rem", display: "none" }}>
          {navData ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {navData && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              background: "#0a0a0a",
              zIndex: 999,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2rem",
              overflow: "hidden",
            }}
          >
            <div 
                style={{ position: "absolute", top: "25px", right: "20px", fontSize: "2rem", cursor: "pointer" }}
                onClick={toggleNav}
            >
                <FaTimes />
            </div>
            
            {links.map((item) => (
              <a
                key={item.title}
                href={item.link}
                onClick={toggleNav}
                style={{
                  fontSize: "2rem",
                  color: "white",
                  textDecoration: "none",
                  fontFamily: "var(--font-display)",
                  fontWeight: "bold",
                }}
              >
                {item.title}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
