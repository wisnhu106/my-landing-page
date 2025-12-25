import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css"

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <Link to="#">LinkedIn</Link>
                <Link to="#">GitHub</Link>
                <Link to="#">Instagram</Link>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2025 Wisnhu. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;