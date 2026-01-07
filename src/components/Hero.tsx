import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="hero dark-hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <span className="highlight-red">Rede Palace </span>
                    <h1>Qualidade e <span className="highlight-red">confiança</span><br />em cada quilômetro.</h1>
                    <p>Na Rede Palace, garantimos a procedência do combustível e oferecemos o melhor atendimento 24 horas por dia.</p>

                    <div className="hero-buttons">
                        <a href="#unidades" className="btn-glow-red">Encontrar Posto Próximo</a>
                        <a href="#servicos" className="btn-glass-dark">Conhecer Serviços</a>
                    </div>

                    {/* Hero Features (Bottom Cards) */}
                    <div className="hero-features-grid">
                        <div className="hero-feature-card">
                            <div className="feature-icon green-glow">
                                <i className="ph-fill ph-check-circle"></i>
                            </div>
                            <div className="feature-text">
                                <strong>Combustível Certificado</strong>
                                <span>100% Petrobras</span>
                            </div>
                        </div>
                        <div className="hero-feature-card">
                            <div className="feature-icon gold-glow">
                                <i className="ph-fill ph-drop"></i>
                            </div>
                            <div className="feature-text">
                                <strong>Qualidade ANP</strong>
                                <span>Fiscalizado e aprovado</span>
                            </div>
                        </div>
                        <div className="hero-feature-card">
                            <div className="feature-icon red-glow">
                                <i className="ph-fill ph-calendar-check"></i>
                            </div>
                            <div className="feature-text">
                                <strong>Desde 2013</strong>
                                <span>11 anos de experiência</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
