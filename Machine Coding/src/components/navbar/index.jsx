import React from "react";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>MyLogo</div>
      <ul style={styles.navLinks}>
        <li>
          <a href="#home" style={styles.link}>
            Home
          </a>
        </li>
        <li>
          <a href="#about" style={styles.link}>
            About
          </a>
        </li>
        <li>
          <a href="#services" style={styles.link}>
            Services
          </a>
        </li>
        <li>
          <a href="#contact" style={styles.link}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#333",
    color: "white",
  },
  logo: {
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  navLinks: {
    listStyle: "none",
    display: "flex",
    gap: "1.5rem",
    margin: 0,
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "1rem",
  },
};

export default Navbar;
