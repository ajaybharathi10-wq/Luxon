import React from "react";

function ProductList() {
  const buttonStyle = {
    minWidth: "140px",
    minHeight: "200px",
    borderRadius: "16px",
    border: "1px solid #ddd",
    background: "#fff",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
    outline: "none",
    textAlign: "center",
  
  };

  const hoverIn = (e) => {
    e.currentTarget.style.transform = "translateY(-6px)";
    e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.15)";
  };

  const hoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "24px",
        padding: "20px 40px",
        overflowX: "auto",
        width: "100%",
        boxSizing: "border-box",
        gap:"75px"
      }}
    >
      {/* Mobile */}
      <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
        <img
          src="public/17-removebg-preview.png"
          alt="Mobile"
          style={{ width: "60px", height: "60px", objectFit: "contain", marginBottom: "10px" }}
        />
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#000" }}>Mobile</div>
      </button>

      {/* Laptop */}
      <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
        <img
          src="public/mac2-removebg-preview.png"
          alt="Laptop"
          style={{ width: "60px", height: "60px", objectFit: "contain", marginBottom: "10px" }}
        />
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#000" }}>Laptop</div>
      </button>

      {/* Tablet */}
      <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
        <img
          src="public/ipad-removebg-preview.png"
          alt="Tablet"
          style={{ width: "60px", height: "60px", objectFit: "contain", marginBottom: "10px" }}
        />
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#000" }}>Tablet</div>
      </button>

      {/* Smartwatch */}
      <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
        <img
          src="https://static1.xdaimages.com/wordpress/wp-content/uploads/2023/09/apple-watch-ultra-2-front.png"
          alt="Smartwatch"
          style={{ width: "60px", height: "60px", objectFit: "contain", marginBottom: "10px" }}
        />
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#000" }}>Smartwatch</div>
      </button>

      {/* Headset */}
      <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
        <img
          src="public/headset-removebg-preview.png"
          alt="Headset"
          style={{ width: "60px", height: "60px", objectFit: "contain", marginBottom: "10px" }}
        />
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#000" }}>Headset</div>
      </button>

      {/* Gaming */}
      <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
        <img
          src="public/joystic-removebg-preview.png"
          alt="Gaming"
          style={{ width: "60px", height: "60px", objectFit: "contain", marginBottom: "10px" }}
        />
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#000" }}>Gaming</div>
      </button>

      {/* Other */}
      <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
        <img
          src="public/3dot-removebg-preview.png"
          alt="Other"
          style={{ width: "60px", height: "60px", objectFit: "contain", marginBottom: "10px" }}
        />
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#000" }}>Other</div>
      </button>
    </div>
  );
}

export default ProductList;
