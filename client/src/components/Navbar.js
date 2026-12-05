
import React from "react";
import TopBanner from "../components/TopBanner";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navLinkStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: isActive ? "#c2b697" : "#fff",
    borderBottom: isActive ? "1px solid #c2b697" : "none",
    paddingBottom: isActive ? "5px" : "0",
  });

  return (
    <>
      <div className="nav">
        <TopBanner />

        <nav className="navbar navbar-dark w-100 navbar-expand-md slide-in">
          <div className="container-xxl">

            {/* Logo */}
            <div className="navbar-brand">
              <span>
                <img
                  src="/assets/gurehadvocates.png"
                  className="img-fluid logo-image"
                  alt="Gureh & Company Advocates logo"
                  width="70"
                  height="70"
                />

                {/* <img
                  src="/assets/gurehadvocate.png"
                  className="img-fluid px-0 logo-text"
                  alt="Gureh & Company Advocates"
                  width="200"
                  height="100"
                /> */}
              </span>
            </div>

            {/* Mobile Navigation Toggle */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#main-nav"
              aria-controls="main-nav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Navigation Links */}
            <div
              className="collapse navbar-collapse justify-content-end align-center"
              id="main-nav"
            >
              <ul className="navbar-nav">

                <li className="nav-item mx-3 mb-2">
                  <NavLink to="/" style={navLinkStyle} end>
                    Home
                  </NavLink>
                </li>

                <li className="nav-item mx-3 mb-2">
                  <NavLink to="/avocatura" style={navLinkStyle}>
                    Practice Areas
                  </NavLink>
                </li>

                <li className="nav-item mx-3 mb-2">
                  <NavLink to="/insolventa" style={navLinkStyle}>
                    Corporate & Commercial
                  </NavLink>
                </li>

                <li className="nav-item mx-3 mb-2">
                  <NavLink to="/informatii-utile" style={navLinkStyle}>
                    Useful Information
                  </NavLink>
                </li>

                <li className="nav-item mx-3 mb-2">
                  <NavLink to="/contact" style={navLinkStyle}>
                    Contact Us
                  </NavLink>
                </li>

              </ul>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
