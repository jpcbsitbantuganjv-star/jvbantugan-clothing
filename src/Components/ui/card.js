import React from 'react';
import './card.css';

const ImageCard = ({ image, title, price, category, reviews, sale }) => {
    return (
        <div className="card-container">
            <div className="image-wrapper">
                {/* Lalabas lang ito kung may sale value */}
                {sale && <div className="sale-tag">{sale}</div>}
                
                <img src={image} alt={title} className="card-image" />
                <button className="add-to-cart">ADD TO CART</button>
            </div>
            <div className="card-content">
                <span className="category">{category}</span>
                <h3 className="title">{title}</h3>
                <div className="price-row">
                    <span className="price">₱{price}</span>
                    <span className="reviews">⭐ {reviews}</span>
                </div>
            </div>
        </div>
    );
};

export default ImageCard;