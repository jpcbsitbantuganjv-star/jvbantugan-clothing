import React, { useRef } from 'react';
import Navbar from './Components/navbar_section';
import Hero from './Components/hero';
import CardList from './Components/cardlist';
import DealOfTheWeek from './Components/deal_of_the_week'; // Siguraduhing nagawa mo na itong file
import Footer from '../../../Components/ui/footer'; 

export default function HomePage() {
    const productsRef = useRef(null);

    const scrollToProducts = () => {
        productsRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="homepage-wrapper" style={{ fontFamily: '"Inter", sans-serif', color: '#111' }}>
            {/* Header with Glassmorphism */}
            <header style={{ 
                position: 'sticky', top: 0, zIndex: 1000, 
                background: 'rgba(255, 255, 255, 0.9)', 
                backdropFilter: 'blur(10px)',
                borderBottom: '1px solid #eee' 
            }}>
                <Navbar />
            </header>

            <main>
                <div onClick={scrollToProducts} style={{ cursor: 'pointer' }}>
                    <Hero />
                </div>

                {/* Collections Section */}
                <section style={{ padding: '80px 5%' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '25px', height: '600px' }}>
                        <div style={{ 
                            backgroundImage: 'linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800")',
                            backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '20px', position: 'relative'
                        }}>
                            <div style={{ position: 'absolute', bottom: '40px', left: '40px', color: '#fff' }}>
                                <h3 style={{ fontSize: '3rem', fontWeight: '900', margin: '0 0 20px 0' }}>WOMEN</h3>
                                <button style={{ padding: '12px 35px', borderRadius: '50px', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>SHOP NOW</button>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '25px' }}>
                            <div style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?q=80&w=500")', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <h4 style={{ color: '#fff', fontSize: '2rem', fontWeight: '800' }}>MEN</h4>
                            </div>
                            <div style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1519704943920-1844582b7530?q=80&w=500")', backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <h4 style={{ color: '#fff', fontSize: '2rem', fontWeight: '800' }}>KIDS</h4>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trendy Products Section - Now with 4 columns grid inside CardList */}
                <section ref={productsRef} style={{ padding: '100px 5%', background: '#fafafa' }}>
                    <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: '900' }}>OUR TRENDY PRODUCTS</h2>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '30px' }}>
                            {['ALL', 'NEW ARRIVALS', 'BEST SELLER'].map((item, idx) => (
                                <span key={item} style={{ 
                                    fontWeight: 'bold', cursor: 'pointer',
                                    color: idx === 0 ? '#000' : '#ccc',
                                    borderBottom: idx === 0 ? '2px solid #000' : 'none'
                                }}>{item}</span>
                            ))}
                        </div>
                    </div>
                    <CardList />
                </section>

                {/* NEW: Deal of the Week Section */}
                <DealOfTheWeek />

            </main>

            <Footer />
        </div>
    );
}