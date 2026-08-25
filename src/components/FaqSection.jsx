import React, { useState } from 'react';

const faqs = [
    { id: 1, question: "What documents do I need to rent a car?", answer: "You need a valid driver's license, passport or ID, and a credit card." },
    { id: 2, question: "Is insurance included?", answer: "Yes, all our vehicles come with comprehensive premium insurance coverage." },
    { id: 3, question: "Can I get the car delivered to my location?", answer: "Yes, we offer delivery to any airport or hotel location." },
    { id: 4, question: "What is the minimum rental period?", answer: "The minimum rental period is 1 day." },
    { id: 5, question: "Can I cancel or modify my booking?", answer: "Yes, you can cancel or modify your booking up to 24 hours before the pickup time with no extra charge." },
    { id: 6, question: "Is there a mileage limit?", answer: "We offer unlimited mileage on all our vehicles so you can drive without any restrictions." },
    { id: 7, question: "What payment methods do you accept?", answer: "We accept all major credit cards, debit cards, and cash payments." },
    { id: 8, question: "Do you offer long-term rentals?", answer: "Yes, we offer weekly and monthly rental packages with special discounted rates." },
];

function FaqSection() {
    const [activeId, setActiveId] = useState(null);

    const toggleFaq = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    return (
        <section id="faq">
            <div className="container">
                <div className="section-header">
                    <p className="section-tag">FAQ</p>
                    <h2>Frequently Asked Questions</h2>
                </div>
                <div className="faq-list">
                    {faqs.map(faq => (
                        <div key={faq.id} className={`faq-item ${activeId === faq.id ? 'active' : ''}`}>
                            <div className="faq-question" onClick={() => toggleFaq(faq.id)}>
                                <span>{faq.question}</span>
                                <i className="fas fa-chevron-down"></i>
                            </div>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FaqSection;