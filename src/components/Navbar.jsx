import React, { useState } from 'react';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar is-fixed-top">
            <div className="container">
                <div className="navbar-brand">
                    <a className="navbar-item" href="#home">
                        <div className="logo">ROYAL <span style={{ color: 'var(--gold)' }}>.</span> RIDE</div>
                    </a>
                    <a role="button" href="#/" className={`navbar-burger ${isOpen ? 'is-active' : ''}`}
                        onClick={() => setIsOpen(!isOpen)}>
                        <span></span><span></span><span></span><span></span>
                    </a>
                </div>
                <div className={`navbar-menu ${isOpen ? 'is-active' : ''}`}>
                    <div className="navbar-start">
                        <a className="navbar-item" href="#home">Home</a>
                        <a className="navbar-item" href="#cars">Fleet</a>
                        <a className="navbar-item" href="#services">Why Us</a>
                        <a className="navbar-item" href="#about">About Us</a>
                        <a className="navbar-item" href="#faq">FAQ</a>
                        <a className="navbar-item" href="#contact">Contact</a>
                    </div>
                    <div className="navbar-end">
                        <div className="navbar-item">
                            <a className="button btn-book" href="#contact">BOOK A TEST DRIVE</a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;