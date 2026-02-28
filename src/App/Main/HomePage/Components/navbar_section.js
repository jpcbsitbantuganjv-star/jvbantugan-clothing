import React from 'react';

export default function NavbarUI() {
    return (
        <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '20px 5%', alignItems: 'center', borderBottom: '1px solid #eee' }}>
            <div style={{ fontWeight: 'bold', fontSize: '24px' }}>🔳 PINOYClothing</div>
            <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', margin: 0 }}>
                <li>HOME</li><li>SHOP</li><li>BLOG</li><li>ABOUT</li>
            </ul>
            <div style={{ fontSize: '20px' }}>🔍 👤 ♡ 🛒</div>
        </nav>
    );
}