import React from 'react';
import './footer.css'; // Dito kukunin ang design

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-container">
                {/* Brand Section */}
                <div className="footer-brand">
                    <h2 className="footer-logo">PINOY<span>Clothing.</span></h2>
                    <p className="footer-desc">
                        Your premier destination for the latest technology and fashion in the Philippines.
                    </p>
                    <div className="social-links">
                        <span className="social-icon">FB</span>
                        <span className="social-icon">IG</span>
                        <span className="social-icon">TW</span>
                    </div>
                </div>

                {/* Links Sections */}
                <div className="footer-links">
                    <h4>INFORMATION</h4>
                    <ul>
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <li>Shipping Policy</li>
                        <li>FAQs</li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h4>MY ACCOUNT</h4>
                    <ul>
                        <li>Login</li>
                        <li>My Cart</li>
                        <li>Order Tracking</li>
                        <li>Wishlist</li>
                    </ul>
                </div>

                {/* Newsletter Section */}
                <div className="footer-newsletter">
                    <h4>NEWSLETTER</h4>
                    <p>Get the latest updates and exclusive tech deals.</p>
                    <div className="newsletter-box">
                        <input type="email" placeholder="Your email address" />
                        <button>JOIN</button>
                    </div>
                    <div className="footer-contact-info">
                        <p>📍 Manila, Philippines</p>
                        <p>📞 +63 2 8123 4567</p>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2026 PINOYTECH E-COMMERCE. ALL RIGHTS RESERVED.</p>
                <div className="footer-legal">
                    <span>Privacy Policy</span>
                    <span>Terms of Service</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;