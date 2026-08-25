import React, { useState } from 'react';

function BookingModal({ car, onClose }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        pickupDate: '',
        returnDate: ''
    });

    if (!car) return null;

    return (
        <div className="modal is-active">
            <div className="modal-background" onClick={onClose}></div>
            <div className="modal-card">

                <header className="modal-card-head">
                    <p className="modal-card-title">Book Your Car</p>
                    <button className="delete" onClick={onClose}></button>
                </header>

                <section className="modal-card-body">
                    <p id="modal-car-name">{car.name}</p>
                    <p id="modal-car-price">{car.price}/day</p>

                    <input type="text" placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })} />

                    <input type="email" placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })} />

                    <input type="tel" placeholder="Phone"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />

                    <input type="date"
                        value={formData.pickupDate}
                        onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })} />

                    <input type="date"
                        value={formData.returnDate}
                        onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })} />
                </section>

                <footer className="modal-card-foot">
                    <button className="button btn-book">CONFIRM BOOKING</button>
                </footer>

            </div>
        </div>
    );
}

export default BookingModal;