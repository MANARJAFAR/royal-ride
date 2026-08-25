import React from 'react';

const contactItems = [
    { id: 1, icon: "fas fa-map-marker-alt", text: "123 Luxury Drive, Dubai, UAE" },
    { id: 2, icon: "fas fa-phone", text: "+971 50 000 0000" },
    { id: 3, icon: "fas fa-envelope", text: "info@royalride.com" },
    { id: 4, icon: "fas fa-clock", text: "Mon - Sun: 9AM - 10PM" },
];

const socialLinks = [
    { id: 1, icon: "fab fa-instagram", href: "#" },
    { id: 2, icon: "fab fa-twitter", href: "#" },
    { id: 3, icon: "fab fa-facebook", href: "#" },
    { id: 4, icon: "fab fa-whatsapp", href: "#" },
];

function ContactSection() {
    return (
        <section id="contact" className="section is-medium">
            <div className="container">

                <div className="section-header">
                    <p className="section-tag">Get in Touch</p>
                    <h2>Contact Us</h2>
                </div>

                <div className="columns is-vcentered">
                    <div className="column is-4">
                        <div className="contact-info">
                            {contactItems.map(item => (
                                <div key={item.id} className="contact-item">
                                    <i className={item.icon}></i>
                                    <p>{item.text}</p>
                                </div>
                            ))}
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

                    <div className="column is-8">
                        <div className="contact-image-container">
                            <img src={require(`../image/contact.jpg`)} alt="Royal Luxury Car" className="contact-car-img" />
                            <div className="image-overlay"></div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default ContactSection;