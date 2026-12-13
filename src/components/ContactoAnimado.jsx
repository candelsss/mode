import { useEffect, useState } from 'react';
import '../styles/contacto.css';

export const ContactoAnimado = ({ imagenes }) => {
    const [showImage, setShowImage] = useState(false);
    const [showInfo, setShowInfo] = useState(false);

    useEffect(() => {
        const t1 = setTimeout(() => setShowImage(true), 200);
        const t2 = setTimeout(() => setShowInfo(true), 800);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    return (
        <main className="Contacto">
            <div className="Contacto-links">
                <a
                    className={`Contacto-instagram ${showInfo ? 'slide-in' : ''}`}
                    href="https://www.instagram.com/mode_estudio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ transitionDelay: '0.25s' }}
                >
                    Instagram
                </a>

                <a
                    href="mailto:info@mode-studio.es"
                    className={`Contacto-email ${showInfo ? 'slide-in' : ''}`}
                    style={{ transitionDelay: '0.1s', marginTop: '0.5rem' }}
                >
                    info@mode-studio.es
                </a>
            </div>

            <div className="Imagen-direccion">
                <div className={`Contenedor-imag ${showImage ? 'fade-in' : ''}`}>
                    <div className="Contacto-img">
                        {imagenes.map((src, index) => (
                            <div
                                className="Background-imagenes"
                                key={src}
                                role="img"
                                aria-label="Proyecto de arquitectura de Mode Estudio en Valencia"
                                style={{ backgroundImage: `url(${src})`, animationDelay: `${index * 10}s` }}
                            ></div>
                        ))}
                    </div>
                </div>

                <address className={`Contacto-direccion ${showInfo ? 'slide-in' : ''}`} style={{ transitionDelay: '0.4s', fontStyle: 'inherit' }}>
                    c/Duque de Calabria, 13
                </address>
                <p className={`Contacto-direccion ${showInfo ? 'slide-in' : ''}`} style={{ transitionDelay: '0.55s' }}>
                    46005,
                </p>
                <p className={`Contacto-direccion ${showInfo ? 'slide-in' : ''}`} style={{ transitionDelay: '0.7s' }}>
                    Valencia
                </p>
            </div>
        </main>
    );
};
