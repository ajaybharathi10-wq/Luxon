import React from "react";

function LaptopPage() {
  const buttonStyle = {
    width: "100%",
    minHeight: "460px",
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "16px",
    padding: "20px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    textAlign: "left",
    boxShadow: "0 10px 25px rgba(15,23,42,0.08)",
    transition: "all 0.6s ease",
    outline: "none",
  };

  const hoverIn = (e) => {
    e.currentTarget.style.transform = "translateY(-6px)";
    e.currentTarget.style.boxShadow = "0 22px 40px rgba(15,23,42,0.18)";
  };

  const hoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 10px 25px rgba(15,23,42,0.08)";
  };

  const ratingBox = {
    fontSize: "13px",
    fontWeight: 700,
    color: "#1e40af",
    background: "#e0e7ff",
    padding: "4px 8px",
    borderRadius: "6px",
    width: "fit-content",
    margin: "8px 0",
  };

  const discountBox = {
    fontSize: "13px",
    fontWeight: 700,
    color: "#065f46",
    background: "#d1fae5",
    padding: "4px 8px",
    borderRadius: "6px",
    marginLeft: "12px",
  };

  const oldPrice = {
    fontSize: "14px",
    color: "#94a3b8",
    textDecoration: "line-through",
    marginLeft: "8px",
  };

  const sectionTitle = {
    fontSize: "28px",
    fontWeight: 800,
    marginBottom: "24px",
    color: "#0f172a",
  };

  return (
    <div style={{ padding: "50px 20px", background: "#f1f5f9", fontFamily: "Arial, sans-serif" }}>

      {/* ASUS SECTION */}
      <div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
        <div style={sectionTitle}>Asus Laptops</div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>
      <div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>
<div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
     

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>
<div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
        

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>
<div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
       

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>


      {/* LENOVO SECTION */}
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        <div style={sectionTitle}>Lenovo Laptops</div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/lenovo_legion_7.png" alt="Lenovo Legion 7" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Lenovo Legion 7</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Ryzen 9, RTX 4070, 32GB RAM</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,19,999</div>
              <div style={oldPrice}>₹2,49,999</div>
              <div style={discountBox}>12% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/lenovo_thinkpad_x1.png" alt="ThinkPad X1" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>ThinkPad X1 Carbon</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,49,999</div>
              <div style={oldPrice}>₹1,69,999</div>
              <div style={discountBox}>12% OFF</div>
            </div>
          </button>

        </div>
      </div>
      <div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>

      <div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>
      <div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>
      <div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>
      <div style={{ maxWidth: "1400px", margin: "0 auto 60px" }}>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px,1fr))", gap: "28px" }}>
          
          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_rog_strix.png" alt="Asus ROG Strix" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ROG Strix G16</div>
            <div style={ratingBox}>4.8</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i9, RTX 4080, 32GB RAM, 1TB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹2,49,999</div>
              <div style={oldPrice}>₹2,79,999</div>
              <div style={discountBox}>11% OFF</div>
            </div>
          </button>

          <button style={buttonStyle} onMouseEnter={hoverIn} onMouseLeave={hoverOut}>
            <img src="public/asus_zenbook_14.png" alt="Asus ZenBook 14" style={{ width: "100%", height: "200px", objectFit: "contain" }} />
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#020617" }}>Asus ZenBook 14 OLED</div>
            <div style={ratingBox}>4.7</div>
            <div style={{ fontSize: "14px", color: "#475569" }}>Intel i7, 16GB RAM, 512GB SSD</div>
            <div style={{ display: "flex", alignItems: "center", marginTop: "12px" }}>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b" }}>₹1,29,999</div>
              <div style={oldPrice}>₹1,49,999</div>
              <div style={discountBox}>13% OFF</div>
            </div>
          </button>

          

        </div>
      </div>
    </div>
  );
}

export default LaptopPage;
