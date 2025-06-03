import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "0",
        left: "0",
        right: "0",
        padding: "20px 0",
        textAlign: "center",
        borderTop: "1px solid #8D8E9C",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "40px",
      }}
    >
      <p>© 2023 . All rights reserved.</p>
      <Link to="/privacy-policy" style={{ color: "#181C23", textDecoration: "none" }}>
        Privacy Policy
      </Link>
      <Link to="/terms-of-service" style={{ color: "#181C23", textDecoration: "none" }}>
        Terms of Service
      </Link>
      <Link to="/cookie-settings" style={{ color: "#181C23", textDecoration: "none" }}>
        Cookies Settings
      </Link>
    </div>
  );
};

export default Footer;