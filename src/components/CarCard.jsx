import React from 'react';

function CarCard({ car, onBook }) {
    return (
        <div className="column is-4">
            <div className="car-card">

                <div className="card-image">
                    <img src={require(`../image/${car.image}`)} alt={car.name} />
                    <div className="car-overlay">
                        <span className="tag is-gold">{car.tag}</span>
                    </div>
                </div>

                <div className="car-card-content p-5">
                    <h3 className="title is-4 white-text">{car.name}</h3>
                    <div className="car-specs">
                        <span>⚡ {car.hp}</span>
                        <span>🏎 {car.speed}</span>
                        <span>📍 {car.maxSpeed}</span>
                    </div>
                    <hr className="has-background-grey-dark" />
                    <div className="is-flex is-justify-content-space-between is-align-items-center">
                        <div className="price-container">
                            <span className="price-amount">{car.price}</span>
                            <span className="price-unit">/day</span>
                        </div>
                        <button
                            className="button btn-outline is-small"
                            onClick={() => onBook(car)}
                        >
                            Book Now
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default CarCard;