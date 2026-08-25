import React from 'react';

function HeroSection() {
    return (
        <section id="home" className="hero is-fullheight">
            <div className="hero-body">
                <div className="container has-text-centered">
                    <h1 className="hero-title">
                        DRIVE YOUR <span className="gold-text">DREAM CAR</span>
                    </h1>
                    <p className="subtitle">Experience the ultimate elegance with Royal Ride.</p>
                    <a href="#cars" className="button btn-book">EXPLORE CARS</a>
                    <a href="#contact" className="button btn-outline ml-3">CONTACT US</a>
                </div>
            </div>
            <div className="scroll-indicator">
                <span></span>
                <i className="fas fa-chevron-down"></i>
            </div>
        </section>
    );
}

export default HeroSection;