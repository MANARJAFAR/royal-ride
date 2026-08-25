import React from 'react';

const services = [
    { id: 1, icon: "fas fa-shield-alt", title: "Premium Insurance", text: "Drive with peace of mind. All our prestige vehicles come with comprehensive premium insurance coverage." },
    { id: 2, icon: "fas fa-map-marker-alt", title: "Airport Delivery", text: "Exclusivity at your doorstep. We deliver and collect your car from any airport or hotel location." },
    { id: 3, icon: "fas fa-user-shield", title: "24/7 VIP Support", text: "Our dedicated concierge team is available around the clock to assist you with any requirements." },
];

function ServicesSection() {
    return (
        <section id="services" className="section about-services">
            <div className="container">
                <div className="columns is-multiline">
                    {services.map(service => (
                        <div key={service.id} className="column is-4 has-text-centered">
                            <div className="service-icon mb-4">
                                <i className={`${service.icon} fa-3x gold-text`}></i>
                            </div>
                            <h3 className="title is-4 has-text-white">{service.title}</h3>
                            <p className="has-text-grey-light">{service.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ServicesSection;