import React from 'react';

const Footer = () => {
    return (
        <footer id="contato" className="footer-modern">
            <div className="footer-container-v2">
                {/* Col 1: Brand */}
                <div className="footer-brand">
                    <a href="#" className="footer-logo-v2">
                        <img src="/IMG/Logo Rede Palace.png" alt="Rede Palace" />
                    </a>
                    <p className="footer-tagline-v2">Qualidade e confiança que movem você.</p>
                    <div className="footer-social-v2">
                        <a href="#" className="social-icon-v2"><i className="ph-fill ph-instagram-logo"></i></a>
                        <a href="#" className="social-icon-v2"><i className="ph-fill ph-facebook-logo"></i></a>
                        <a href="#" className="social-icon-v2"><i className="ph-fill ph-whatsapp-logo"></i></a>
                    </div>
                </div>

                {/* Col 2: Navigation */}
                <div className="footer-col-v2">
                    <h4>Navegação</h4>
                    <nav className="footer-links-v2">
                        <a href="#home">Início</a>
                        <a href="#sobre">Sobre Nós</a>
                        <a href="#servicos">Serviços</a>
                        <a href="#unidades">Unidades</a>
                        <a href="#contato">Contato</a>
                    </nav>
                </div>

                {/* Col 3: Contact Info */}
                <div className="footer-col-v2">
                    <h4>Fale Conosco</h4>
                    <div className="footer-contact-v2">
                        <div className="contact-item-v2">
                            <i className="ph-fill ph-phone"></i>
                            <span>(00) 1234-5678</span>
                        </div>
                        <div className="contact-item-v2">
                            <i className="ph-fill ph-envelope"></i>
                            <span>contato@redepalace.com.br</span>
                        </div>
                        <div className="contact-item-v2">
                            <i className="ph-fill ph-clock"></i>
                            <span>Horário: Seg-Sex, 8h-18h</span>
                        </div>
                    </div>
                </div>

                {/* Col 4: Location */}
                <div className="footer-col-v2">
                    <h4>Localização</h4>
                    <div className="footer-contact-v2">
                        <div className="contact-item-v2">
                            <i className="ph-fill ph-map-pin"></i>
                            <span>Av. Principal, 100, Teresina - PI</span>
                        </div>
                        <a href="#unidades" className="footer-map-link">Ver no Mapa</a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom-v2">
                <p>&copy; 2025 Rede Palace. Todos os direitos reservados.</p>
                <p>Política de Privacidade</p>
                <i className="ph-fill ph-sparkle star-decor"></i>
            </div>
        </footer>
    );
};

export default Footer;
