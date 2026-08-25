import React from 'react';
import CarCard from './CarCard';
import cars from '../data/Cars';

function CarsSection({ onBook }) {
    return (
        <section id="cars" className="section is-medium">
            <div className="container">

                <div className="section-header">
                    <p className="section-tag">OUR COLLECTION</p>
                    <h2>Featured Cars</h2>
                </div>

                <div className="columns is-multiline mt-6">
                    {cars.map(car => (
                        <CarCard key={car.id} car={car} onBook={onBook} />
                    ))}
                </div>

            </div>
        </section>
    );
}

export default CarsSection;