import React from 'react';

const Services = () => {
    return (
        <section id="servicos" className="services-section">
            <div className="container">
                <div className="services-header">
                    <h2>Nossos Serviços</h2>
                    <p>Muito mais que apenas abastecer. Cuidamos de você e do seu carro.</p>
                </div>
                <div className="services-cards">
                    {/* Card 1: Combustível Premium */}
                    <div className="service-card-modern">
                        <div className="card-icon-wrapper">
                            <i className="ph-light ph-drop"></i>
                        </div>
                        <h3>Combustível Premium</h3>
                        <p>Gasolina e Diesel com qualidade certificada e máximo desempenho.</p>
                        <a href="#unidades" className="card-link">Saiba mais <i className="ph-bold ph-caret-right"></i></a>
                    </div>

                    {/* Card 2: Troca de Óleo (Featured) */}
                    <div className="service-card-modern featured">
                        <div className="featured-top-bar">
                            <div className="featured-badge">
                                <i className="ph-fill ph-star"></i> Serviço Especializado
                            </div>
                            <div className="card-icon-wrapper">
                                <i className="ph-fill ph-funnel"></i>
                            </div>
                        </div>
                        <h3>Troca de Óleo</h3>
                        <p>Profissionais especializados e as melhores marcas de lubrificantes do mercado.</p>
                        <a href="https://wa.me/5515988356242" className="card-btn-primary">Agendar agora <i className="ph-bold ph-caret-right"></i></a>
                    </div>

                    {/* Card 3: Conveniência 24h */}
                    <div className="service-card-modern">
                        <div className="card-icon-wrapper">
                            <i className="ph-light ph-storefront"></i>
                        </div>
                        <h3>Conveniência 24h</h3>
                        <p>Lojas completas com tudo o que você precisa, a qualquer hora do dia ou da noite.</p>
                        <a href="#unidades" className="card-link">Ver detalhes <i className="ph-bold ph-caret-right"></i></a>
                    </div>

                    {/* Card 4: Wi-Fi Grátis */}
                    <div className="service-card-modern">
                        <div className="card-icon-wrapper">
                            <i className="ph-light ph-wifi-high"></i>
                        </div>
                        <h3>Wi-Fi Grátis</h3>
                        <p>Conectividade de alta velocidade para você aproveitar enquanto faz uma pausa.</p>
                        <a href="#unidades" className="card-link">Saiba mais <i className="ph-bold ph-caret-right"></i></a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
