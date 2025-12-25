import React, {useState} from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
    const [isMobile, setIsMobile] = useState(false);

    const closeMobileMenu = () => setIsMobile(false);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-logo">
                    <NavLink to="/" onClick={closeMobileMenu}>Dev<span>Poorto.</span></NavLink>
                </div>

                <ul className={isMobile ? "nav-links-mobile" : "nav-links"}
                    onClick={() => setIsMobile(false)}>
                    <li>
                        <NavLink to={"/"} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active" : ""}>Beranda</NavLink>
                    </li>
                    <li>
                        <NavLink to={"/projects"} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active" : ""}>Proyek</NavLink>
                    </li>
                    <li>
                        <NavLink to={"/contact"} onClick={closeMobileMenu} className={({ isActive }) => isActive ? "active" : ""}>Kontak</NavLink>
                    </li>
                </ul>

                <button className="mobile-menu-icon" onClick={() => setIsMobile(!isMobile)}>
                    {isMobile ? "✕" : "☰"}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;