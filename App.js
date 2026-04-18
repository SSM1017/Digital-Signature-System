import React from "react";
import Sign from "./Sign";
import Verify from "./Verify";

function App() {
  return (
    <div style={styles.page}>
      
      {/* Navbar */}
      <nav style={styles.nav}>
        <h2 style={styles.logo}>🔐 DigiSign</h2>
        <span style={styles.navText}>Secure Document Verification</span>
      </nav>

      {/* Hero Section */}
      <div style={styles.hero}>
        <h1>Digital Signature System</h1>
        <p>Secure. Verify. Trust your digital documents.</p>
      </div>

      {/* Main Content */}
      <div style={styles.container}>
        <div style={styles.card}>
          <Sign />
        </div>

        <div style={styles.card}>
          <Verify />
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        Created by TY09 - 04 & 05
      </footer>

    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Segoe UI",
    background: "#f7f3ec",
    minHeight: "100vh",
  },

  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 40px",
    background: "#e8dccb",
    alignItems: "center",
  },

  logo: {
    color: "#4b3b2a",
  },

  navText: {
    color: "#7a5c3e",
  },

  hero: {
    textAlign: "center",
    padding: "40px 20px",
  },

  container: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    padding: "20px",
    flexWrap: "wrap",
  },

  card: {
    background: "#fffaf3",
    padding: "25px",
    borderRadius: "15px",
    width: "400px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    marginTop: "40px",
    background: "#e8dccb",
    color: "#5a4634",
  },
};

export default App;