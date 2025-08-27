import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>

        {/* Logo & Address */}
        <div style={styles.section}>
          <img
            src="/img/ccrlogo.svg" // Place your logo in public folder or use a URL
            alt="Capital Connect Logo"
            style={styles.logo}
          />
        </div>

        {/* Address */}
        <div style={styles.section}>
          <h3 style={styles.title}>
            <span style={styles.icon}>📍</span> Address
          </h3>
          <p>B-1508, T-3, NX ONE, TECHZONE-4,<br />
             Greater Noida (West), Uttar Pradesh,<br />
             201306</p>
        </div>

        {/* Contact */}
        <div style={styles.section}>
          <h3 style={styles.title}>
            <span style={styles.icon}>📞</span> Contact
          </h3>
          <p><strong>Phone:</strong> 0120 6058298</p>
          <p><strong>Email:</strong> info@capitalconnectrealtors.com</p>
        </div>

        {/* Social Media */}
        <div style={styles.section}>
          <h3 style={styles.title}>Follow Us</h3>
          <div style={styles.socialIcons}>
            <a href="#" style={styles.iconBtn}><FaFacebookF /></a>
            <a href="#" style={styles.iconBtn}><FaInstagram /></a>
            <a href="#" style={styles.iconBtn}><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      <hr style={{ marginTop: "30px", borderColor: "#eee" }} />

      {/* Bottom text */}
      <p style={styles.bottom}>
        © Copyright <strong>Capital Connect Realtors</strong> All Rights Reserved
      </p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: "#fff",
    padding: "40px 20px",
    fontFamily: "sans-serif",
    fontSize: "14px",
    color: "#333",
  },
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "30px",
    alignItems: "flex-start",
  },
  section: {
    display: "flex",
    flexDirection: "column",
  },
  title: {
    fontWeight: "bold",
    marginBottom: "10px",
    fontSize: "16px",
  },
  icon: {
    color: "#f7b731",
    marginRight: "5px",
  },
  logo: {
    height: "70px",
    marginBottom: "10px",
  },
  socialIcons: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  iconBtn: {
    border: "1px solid #ccc",
    borderRadius: "50%",
    padding: "10px",
    fontSize: "16px",
    color: "#333",
    textDecoration: "none",
    transition: "all 0.3s ease",
  },
  bottom: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "13px",
  },
};

export default Footer;
