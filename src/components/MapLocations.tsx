"use client";
import React, { useRef, useState } from 'react';

const MapLocations = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [locating, setLocating] = useState(false);

    const scroll = (direction: 'next' | 'prev') => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const card = container.querySelector('.location-card') as HTMLElement;
            if (card) {
                const cardWidth = card.offsetWidth + 24;
                if (direction === 'next') {
                    if (container.scrollLeft + container.offsetWidth >= container.scrollWidth - 20) {
                        container.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                        container.scrollBy({ left: cardWidth, behavior: 'smooth' });
                    }
                } else {
                    if (container.scrollLeft <= 10) {
                        container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
                    } else {
                        container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
                    }
                }
            }
        }
    };

    const handleLocateMe = () => {
        if (!navigator.geolocation) {
            alert('Geolocalização não é suportada pelo seu navegador.');
            return;
        }

        setLocating(true);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                const mapsUrl = `https://www.google.com/maps/search/Posto+Rede+Palace/@${latitude},${longitude},14z`;
                window.open(mapsUrl, '_blank');
                setLocating(false);
            },
            (error) => {
                setLocating(false);
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        alert('Você negou a permissão de localização. Por favor, habilite nas configurações do navegador.');
                        break;
                    case error.POSITION_UNAVAILABLE:
                        alert('Informação de localização indisponível.');
                        break;
                    case error.TIMEOUT:
                        alert('A requisição de localização expirou. Tente novamente.');
                        break;
                    default:
                        alert('Ocorreu um erro ao obter sua localização.');
                        break;
                }
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
        );
    };

    const locations = [
        { city: 'Boituva', address: 'Rua Manoel dos Santos Freire, 535', cep: '18550-000' },
        { city: 'Alphaville', address: 'Alameda Araguaia, 300', cep: 'Barueri - SP' },
        { city: 'Araçatuba', address: 'Rua Aguapeí, 970 - Vila Carvalho', cep: '16025-295' },
        { city: 'Votorantim', address: 'Av. Gisele Constantino, 1500', cep: '18110-650' },
        { city: 'Cerquilho', address: 'Rua Dr. Soares Hungria, 222', cep: '18520-000' },
        { city: 'Itapecerica', address: 'Av. XV de Novembro, 10', cep: '06850-000' },
    ];

    return (
        <section id="unidades" className="map-section section">
            <div className="container">
                <div className="section-header">
                    <h2>Encontre seu Posto</h2>
                    <p>Localize a unidade Rede Palace mais próxima de você.</p>
                </div>

                <div className="map-container">
                    <div className="map-toolbar">
                        <div className="map-title-info">
                            <i className="ph-fill ph-map-trifold"></i>
                            <span>Postos Rede Palace</span>
                        </div>
                        <button
                            className="btn-locate"
                            onClick={handleLocateMe}
                            disabled={locating}
                        >
                            <i className={`ph-fill ${locating ? 'ph-spinner' : 'ph-navigation-arrow'}`}></i>
                            {locating ? 'Localizando...' : 'Utilizar minha localização'}
                        </button>
                    </div>
                    <iframe
                        src="https://www.google.com/maps/d/embed?mid=1oOHsvwp2jX_Enp4wdVm8NgagSEBb910&ehbc=2E312F&noprof=1"
                        width="100%"
                        height="480"
                        style={{ border: 0, borderRadius: '12px' }}
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                </div>

                <div className="locations-slider-container">
                    <button className="nav-btn prev-btn" onClick={() => scroll('prev')} aria-label="Anterior">
                        <i className="ph-bold ph-caret-left"></i>
                    </button>

                    <div className="locations-grid" ref={scrollContainerRef}>
                        {locations.map((loc, idx) => (
                            <div key={idx} className="location-card">
                                <div className="location-icon">
                                    <i className="ph-fill ph-map-pin"></i>
                                </div>
                                <h3>POSTO REDE PALACE - {loc.city}</h3>
                                <p>{loc.address}</p>
                                <p>{loc.city} - SP, {loc.cep}</p>
                                <a
                                    href={`https://maps.google.com/?q=POSTO+REDE+PALACE+${loc.city}+SP`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary btn-sm"
                                >
                                    Ver no Mapa
                                </a>
                            </div>
                        ))}
                    </div>

                    <button className="nav-btn next-btn" onClick={() => scroll('next')} aria-label="Próximo">
                        <i className="ph-bold ph-caret-right"></i>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MapLocations;
