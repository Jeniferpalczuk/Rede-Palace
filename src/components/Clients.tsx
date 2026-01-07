import React from 'react';

const Clients = () => {
    const logos = [
        { src: '/IMG/Alfa.png', alt: 'Alfa' },
        { src: '/IMG/Correio.jpg', alt: 'Correios' },
        { src: '/IMG/Habib\'s.png', alt: 'Habibs' },
        { src: '/IMG/JSL.png', alt: 'JSL' },
        { src: '/IMG/Patrus.png', alt: 'Patrus' },
        { src: '/IMG/Swift.png', alt: 'Swift' },
    ];

    return (
        <section id="clientes" className="section clients">
            <div className="container">
                <div className="section-header">
                    <h2>Alguns Clientes</h2>
                    <p>Empresas que confiam na qualidade Rede Palace.</p>
                </div>
                <div className="clients-marquee">
                    <div className="marquee-track">
                        {/* First set */}
                        {logos.map((logo, idx) => (
                            <div key={idx} className="client-logo">
                                <img src={logo.src} alt={logo.alt} />
                            </div>
                        ))}
                        {/* Duplicate for seamless loop */}
                        {logos.map((logo, idx) => (
                            <div key={`dup-${idx}`} className="client-logo">
                                <img src={logo.src} alt={logo.alt} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Clients;
