"use client";
import React, { useState, useEffect } from 'react';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header island-header ${scrolled ? 'scrolled' : ''}`}>
            <nav className="nav-island">
                <a href="#home" className="island-logo">
                    <img src="/IMG/Logo Rede Palace.png" alt="Rede Palace" />
                </a>

                <div className="island-divider"></div>

                <div className="island-menu">
                    <a href="#home" className="island-link active">
                        <i className="ph-fill ph-house"></i>
                        <span>Início</span>
                    </a>
                    <a href="#sobre" className="island-link">
                        <i className="ph-fill ph-info"></i>
                        <span>Sobre</span>
                    </a>
                    <a href="#unidades" className="island-link">
                        <i className="ph-fill ph-map-pin"></i>
                        <span>Unidades</span>
                    </a>
                </div>
            </nav>
        </header>
    );
};

export default Header;
