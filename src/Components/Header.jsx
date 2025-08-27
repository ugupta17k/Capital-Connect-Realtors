import React from "react";
import { NavLink } from "react-router-dom";
import "/src/Components/css/Header.css"; // Assuming you have a CSS file for styles

const Header = () => {

  return (
    <header>
      <div>
        <a href="App.jsx">
          <img src="/img/ccrlogo.svg" alt="" />
        </a>
      </div>
      <nav>
        <div className="navbar">
          <div>
            <NavLink className="navlink" to="/">
              Home
            </NavLink>
          </div>
          <div>
            <NavLink className="navlink"  to="/about">
              About Us
            </NavLink>
          </div>
          <div>
            <NavLink className="navlink" to="/services">
              Services
            </NavLink>
          </div>
          <div>
            <NavLink className="navlink" to="/properties">
              Properties
            </NavLink>
          </div>
          <div>
            <NavLink className="navlink" to="/career">
              Career
            </NavLink>
          </div>
          <div>
            <NavLink className="navlink" to="/contact">
              Contact
            </NavLink>
          </div>
        </div>
        <i class="mobile-nav-toggle d-xl-none bi bi-list"></i>
      </nav>
    </header>
  );
};

export default Header;
