import React from 'react';
import './deal_of_the_week.css';

const DealOfTheWeek = () => {
    return (
        <section className="fashion-deal-section">
            <div className="fashion-container">
                {/* Image Side - Unang makikita para sa "Visual Impact" */}
                <div className="fashion-image-wrapper">
                    <img 
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000" 
                        alt="PinoyClothing Premium Collection" 
                        className="main-deal-img"
                    />
                    <div className="floating-sale-tag">
                        <span className="sale-percent">-20%</span>
                        <span className="sale-text">OFF</span>
                    </div>
                </div>

                {/* Text Side - Elegant Typography */}
                <div className="fashion-content-wrapper">
                    <div className="brand-badge">SEASONAL EXCLUSIVE</div>
                    <h2 className="fashion-title">The Summer <br/><em>Essentials</em></h2>
                    <p className="fashion-description">
                        Experience the perfect blend of traditional Filipino craftsmanship and modern summer comfort. 
                        Our limited edition linens are designed to keep you elegant under the sun.
                    </p>

                    {/* Minimalist Racing-Style Timer */}
                    <div className="countdown-grid">
                        <div className="count-item">02 <small>DAYS</small></div>
                        <div className="count-item">14 <small>HOURS</small></div>
                        <div className="count-item">55 <small>MINS</small></div>
                    </div>

                    <button className="fashion-cta-btn">EXPLORE COLLECTION</button>
                </div>
            </div>

            {/* Bottom Luxury Features */}
            <div className="luxury-features">
                <div className="feature-card">
                    <span className="feature-icon">☀️</span>
                    <h5>UV PROTECTION</h5>
                    <p>Designed for tropical safety</p>
                </div>
                <div className="feature-card">
                    <span className="feature-icon">🌬️</span>
                    <h5>ULTRA BREATHABLE</h5>
                    <p>Stay fresh in 35°C heat</p>
                </div>
                <div className="feature-card">
                    <span className="feature-icon">🌿</span>
                    <h5>ECO-FRIENDLY</h5>
                    <p>Sustainably sourced fabrics</p>
                </div>
            </div>
        </section>
    );
};

export default DealOfTheWeek;