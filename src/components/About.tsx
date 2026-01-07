import React from 'react';

const About = () => {
    return (
        <>
            <section id="sobre" className="about-section-modern">
                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="about-content-wrapper">
                        <span className="about-tagline">Sobre a Rede Palace</span>
                        <h2 className="about-title-main">Desde 2013</h2>
                        <h3 className="about-subtitle-main">Abastecendo com confiança<br />Cuidando de quem passa por<br />aqui todos os dias</h3>
                        <p className="about-description-text">
                            Mais do que um posto de gasolina, somos um ponto de apoio completo e confiável para motoristas e famílias, oferecendo qualidade, conforto e atendimento de excelência.
                        </p>
                    </div>

                    <div className="about-features-row">
                        {/* Card 1: Segurança */}
                        <div className="about-feature-card-v2">
                            <div className="feature-top">
                                <div className="feature-icon-v2">
                                    <i className="ph ph-shield-check"></i>
                                </div>
                                <h4 className="feature-title-v2">Segurança<br />24h</h4>
                            </div>
                            <p className="feature-description-v2">Monitoramento por câmeras 24 horas por dia.</p>
                        </div>

                        {/* Card 2: Equipe */}
                        <div className="about-feature-card-v2">
                            <div className="feature-top">
                                <div className="feature-icon-v2">
                                    <i className="ph ph-users"></i>
                                </div>
                                <h4 className="feature-title-v2">Equipe<br />Especializada</h4>
                            </div>
                            <p className="feature-description-v2">Time treinado e uniformizado para melhor atender você.</p>
                        </div>

                        {/* Card 3: Fidelidade */}
                        <div className="about-feature-card-v2">
                            <div className="feature-top">
                                <div className="feature-icon-v2">
                                    <i className="ph ph-gift"></i>
                                </div>
                                <h4 className="feature-title-v2">Fidelidade<br />Exclusiva</h4>
                            </div>
                            <p className="feature-description-v2">Programa de pontos e vantagens para clientes frequentes.</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Stats Bar */}
                <div className="about-stats-bar">
                    <div className="stats-grid-v2">
                        <div className="stat-item-v2">
                            <i className="ph-fill ph-drop stat-icon-v2"></i>
                            <div className="stat-info-v2">
                                <span className="stat-value-v2">10 milhões</span>
                                <span className="stat-label-v2">Litros vendidos</span>
                            </div>
                        </div>
                        <div className="stat-item-v2">
                            <i className="ph-fill ph-users-three stat-icon-v2"></i>
                            <div className="stat-info-v2">
                                <span className="stat-value-v2">15 mil</span>
                                <span className="stat-label-v2">Clientes por mês</span>
                            </div>
                        </div>
                        <div className="stat-item-v2">
                            <i className="ph-fill ph-gas-station stat-icon-v2"></i>
                            <div className="stat-info-v2">
                                <span className="stat-value-v2">10+</span>
                                <span className="stat-label-v2">Unidades</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
