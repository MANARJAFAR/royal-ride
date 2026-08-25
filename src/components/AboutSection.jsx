import React from 'react';

const aboutSections = [
    { id: 1, tag: "OUR STORY", title: "Born From Passion", text: "Royal Ride was founded with one goal — to make luxury accessible. We started with 5 cars and a dream, and today we're proud to offer 50+ premium vehicles across the region.", image: "about1.jpg", reversed: true },
    { id: 2, tag: "OUR VISION", title: "Redefining Luxury", text: "We envision a world where every journey feels first-class. Whether it's a business trip or a special occasion, we bring the finest cars to your doorstep.", image: "about2.jpg", reversed: false },
    { id: 3, tag: "OUR PROMISE", title: "Excellence Every Time", text: "We promise transparency, reliability, and luxury at every step. No hidden fees, no compromises — just an exceptional driving experience from start to finish.", image: "about3.jpg", reversed: true },
];

function AboutSection() {
    return (
        <section className="section" id="about">
            <div className="container">
                {aboutSections.map(item => (
                    <div key={item.id} className={`columns is-vcentered mb-6 ${item.reversed ? 'is-reversed-mobile' : ''}`}>
                        {item.reversed ? (
                            <>
                                <div className="column is-6">
                                    <img src={require(`../image/${item.image}`)} alt={item.title} />
                                </div>
                                <div className="column is-6">
                                    <p className="section-tag">{item.tag}</p>
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="column is-6">
                                    <p className="section-tag">{item.tag}</p>
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </div>
                                <div className="column is-6">
                                    <img src={require(`../image/${item.image}`)} alt={item.title} />
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default AboutSection;