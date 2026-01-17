import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        width: "100%",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#ffffff", // ✅ solid light background
        fontFamily: "Arial, sans-serif",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)", // optional subtle shadow for depth
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "16px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* LOGO + TEXT */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <img
            src="/logo_8k_-_Copy-removebg-preview.png"
            alt="Luxon Logo"
            style={{
              height: "42px",
            }}
          />

          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#000",
              letterSpacing: "1px",
              marginTop: "4px",
            }}
          >
            𝙻𝚞𝚡𝚘𝚗
          </div>
        </div>

        {/* SEARCH */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <input
            type="text"
            placeholder="Search premium products"
            style={{
              width: "380px",
              padding: "10px 38px 10px 18px",
              borderRadius: "30px",
              border: "1px solid #ccc",
              outline: "none",
              boxShadow: "none",
              fontSize: "14px",
              backgroundColor: "#f5f5f5",
              color: "#000",
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='%23555' viewBox='0 0 24 24'><path d='M10 2a8 8 0 105.293 14.293l5.707 5.707 1.414-1.414-5.707-5.707A8 8 0 0010 2zm0 2a6 6 0 110 12 6 6 0 010-12z'/></svg>\")",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right 12px center",
              backgroundSize: "16px",
            }}
          />
        </div>

        {/* BUTTONS */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "22px",
          }}
        >
          <button
            style={{
              padding: "8px 18px",
              borderRadius: "20px",
              background: "transparent",
              border: "none",
              outline: "none",
              boxShadow: "none",
              cursor: "pointer",
              fontSize: "14px",
              color: "#000",
            }}
            onMouseDown={(e) => e.preventDefault()}
          >
            Home
          </button>

          <button
            style={{
              padding: "8px 18px",
              borderRadius: "20px",
              background: "transparent",
              border: "none",
              outline: "none",
              boxShadow: "none",
              cursor: "pointer",
              fontSize: "14px",
              color: "#000",
            }}
            onMouseDown={(e) => e.preventDefault()}
          >
            Login
          </button>

          <button
            style={{
              padding: "8px 18px",
              borderRadius: "20px",
              background: "transparent",
              border: "none",
              outline: "none",
              boxShadow: "none",
              cursor: "pointer",
              fontSize: "14px",
              color: "#000",
            }}
            onMouseDown={(e) => e.preventDefault()}
          >
            Cart
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
