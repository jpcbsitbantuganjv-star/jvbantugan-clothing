import React from 'react';

export default function Hero() {
    return (
        <section style={styles.heroContainer}>
            {/* Overlay para hindi malunod ang text sa background image */}
            <div style={styles.overlay}></div>

            <div style={styles.heroContent}>
                {/* Left Side: Summer Text */}
                <div style={styles.textSide}>
                    <div style={styles.tagline}>
                        <span style={styles.line}></span>
                        <span style={styles.tagText}>SUMMER COLLECTION 2026</span>
                    </div>
                    <h1 style={styles.mainTitle}>
                        Chasing <br />
                        <span style={{ color: '#ff4d4d' }}>Sunlight.</span>
                    </h1>
                    <p style={styles.description}>
                        Experience the heat with our newest breathable fabrics. 
                        Designed for the tropical soul.
                    </p>
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <button style={styles.primaryBtn}>SHOP NOW</button>
                        <button style={styles.secondaryBtn}>VIEW LOOKBOOK</button>
                    </div>
                </div>

                {/* Right Side: New Summer Image */}
                <div style={styles.imageSide}>
                    <div style={styles.imageWrapper}>
                        {/* Bago at Visible na Summer Model Image */}
                        <img 
                            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800" 
                            alt="Summer Fashion" 
                            style={styles.modelImg}
                        />
                        {/* Floating Price Tag/Badge */}
                        <div style={styles.priceBadge}>
                            <span style={{ fontSize: '0.7rem' }}>STARTING AT</span>
                            <br /><strong>₱599</strong>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

const styles = {
    heroContainer: {
        height: '90vh',
        width: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        // Summer Background (Aerial view of beach/pool)
        backgroundImage: 'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overflow: 'hidden'
    },
    overlay: {
        position: 'absolute',
        inset: 0,
        // Gradient mula sa itim (para sa text) patungong transparent
        background: 'linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
        zIndex: 1
    },
    heroContent: {
        position: 'relative',
        zIndex: 2,
        width: '100%',
        padding: '0 8%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    textSide: {
        flex: 1,
        color: '#fff'
    },
    tagline: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '20px'
    },
    line: {
        width: '50px',
        height: '2px',
        background: '#ff4d4d'
    },
    tagText: {
        letterSpacing: '5px',
        fontWeight: '700',
        fontSize: '0.9rem'
    },
    mainTitle: {
        fontSize: 'clamp(3.5rem, 8vw, 6rem)',
        fontWeight: '900',
        lineHeight: '1',
        margin: '0 0 25px 0',
        textShadow: '2px 4px 10px rgba(0,0,0,0.2)'
    },
    description: {
        fontSize: '1.2rem',
        maxWidth: '450px',
        lineHeight: '1.6',
        marginBottom: '40px',
        color: 'rgba(255,255,255,0.8)'
    },
    primaryBtn: {
        padding: '18px 45px',
        background: '#ff4d4d',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        fontWeight: '900',
        cursor: 'pointer',
        boxShadow: '0 10px 20px rgba(255, 77, 77, 0.3)'
    },
    secondaryBtn: {
        padding: '18px 45px',
        background: 'transparent',
        color: '#fff',
        border: '2px solid #fff',
        borderRadius: '4px',
        fontWeight: '900',
        cursor: 'pointer'
    },
    imageSide: {
        flex: 1,
        display: 'flex',
        justifyContent: 'flex-end'
    },
    imageWrapper: {
        position: 'relative',
        width: '400px',
        height: '550px',
        border: '15px solid rgba(255,255,255,0.2)', // Semi-transparent border
        backdropFilter: 'blur(5px)',
        borderRadius: '20px',
        overflow: 'visible'
    },
    modelImg: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderRadius: '5px'
    },
    priceBadge: {
        position: 'absolute',
        top: '40px',
        left: '-30px',
        background: '#fff',
        color: '#000',
        padding: '15px',
        borderRadius: '50%',
        width: '90px',
        height: '90px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        fontWeight: '800'
    }
};