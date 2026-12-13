import { useEffect, useState } from 'react';
import '../styles/contacto.css';

export const ContactoAnimado = ({ imagenes }) => {
    const [showImage, setShowImage] = useState(false);
    const [showInfo, setShowInfo] = useState(false);

    useEffect(() => {
        const t1 = setTimeout(() => setShowImage(true), 200);
        const t2 = setTimeout(() => setShowInfo(true), 1200);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    return (
        <main className="Contacto">
            <div className="Contacto-links">
                <a
                    href="mailto:info@mode-studio.es"
                    className={`Contacto-email ${showInfo ? 'slide-in' : ''}`}
                    style={{ transitionDelay: '0.5s' }}
                >
                    info@mode-studio.es
                </a>
                <a
                    className={`Contacto-instagram ${showInfo ? 'slide-in' : ''}`}
                    href="https://www.instagram.com/mode_estudio/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ transitionDelay: '1.8s' }}
                >
                    Instagram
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

                <address className={`Contacto-direccion ${showInfo ? 'slide-in' : ''}`} style={{ transitionDelay: '2.3s', fontStyle: 'inherit' }}>
                    c/Duque de Calabria, 13
                </address>
                <p className={`Contacto-direccion ${showInfo ? 'slide-in' : ''}`} style={{ transitionDelay: '2.3s' }}>
                    46005,
                </p>
                <p className={`Contacto-direccion ${showInfo ? 'slide-in' : ''}`} style={{ transitionDelay: '2.3s' }}>
                    Valencia
                </p>
            </div>
        </main>
    );
};
