import React from "react";

const Navbar = () => {
  const [active, setActive] = React.useState("Home");

  const links = ["Home", "About", "Services", "Portfolio", "Contact"];

  return (
    <nav
      style={{
        fontFamily: "Inter, sans-serif",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 6%",
          height: "80px",
          background: "#0f172a",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontSize: "28px",
            fontWeight: "800",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          <span style={{ color: "#3b82f6" }}>Anas</span>
        </div>

        {/* Navigation */}
        <div
          style={{
            display: "flex",
            gap: "12px",
          }}
        >
          {links.map((link) => (
            <button
              key={link}
              onClick={() => setActive(link)}
              style={{
                border: "none",
                cursor: "pointer",
                background:
                  active === link ? "rgba(59,130,246,0.15)" : "transparent",
                color: active === link ? "#60a5fa" : "#cbd5e1",
                padding: "10px 18px",
                borderRadius: "10px",
                fontSize: "15px",
                fontWeight: active === link ? "600" : "500",
                transition: "0.3s ease",
              }}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Button */}
        <button
          style={{
            padding: "12px 22px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            boxShadow: "0 8px 20px rgba(37,99,235,0.3)",
          }}
        >
          Let's Talk
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
