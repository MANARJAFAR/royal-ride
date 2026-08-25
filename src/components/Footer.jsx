import React from 'react';

const navLinks = [
    { id: 1, href: "#home", label: "Home" },
    { id: 2, href: "#cars", label: "Fleet" },
    { id: 3, href: "#services", label: "Why Us" },
    { id: 4, href: "#about", label: "About Us" },
    { id: 5, href: "#faq", label: "FAQ" },
    { id: 6, href: "#contact", label: "Contact" },
];

const socialLinks = [
    { id: 1, icon: "fab fa-instagram", href: "#" },
    { id: 2, icon: "fab fa-twitter", href: "#" },
    { id: 3, icon: "fab fa-facebook", href: "#" },
    { id: 4, icon: "fab fa-whatsapp", href: "#" },
];

function Footer() {
    return (
        <footer id="footer">
            <div className="container">
                <div className="columns">
                    <div className="column is-4">
                        <div className="logo">ROYAL <span style={{ color: 'var(--gold)' }}>.</span> RIDE</div>
                        <p>Experience the ultimate luxury car rental service.</p>
                    </div>
                    <div className="column is-4">
                        <h4>Quick Links</h4>
                        <ul>
                            {navLinks.map(link => (
                                <li key={link.id}>
                                    <a className="navbar-item" href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="column is-4">
                        <h4>Follow Us</h4>
                        <div className="social-links">
                            {socialLinks.map(link => (
                                <a key={link.id} href={link.href}>
                                    <i className={link.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© 2025 Royal Ride. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;