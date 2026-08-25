import React from 'react';

function CtaBanner() {
    return (
        <section className="cta-banner">
            <div className="container">
                <div className="cta-content">
                    <div className="cta-text">
                        <h3>Ready to Drive Your Dream Car?</h3>
                        <p>Experience the ultimate luxury with our exclusive fleet. Book now and get 10% off your first rental!</p>
                    </div>
                    <div className="cta-action">
                        <a href="#cars" className="button is-gold-cta">RENT YOUR CAR NOW</a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CtaBanner;