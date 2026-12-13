import { useEffect, useState } from 'react';
import '../styles/inicio.css';

export const IntroSlider = ({ images, logoSrc }) => {
    const [indice, setIndice] = useState(0);
    const [primeraAnimacion, setPrimeraAnimacion] = useState(true);

    useEffect(() => {
        let timeoutId;
        let esPrimeraVuelta = true;

        const tick = () => {
            setIndice((prev) => (prev + 1) % images.length);
            if (esPrimeraVuelta) {
                esPrimeraVuelta = false;
                setPrimeraAnimacion(false);
            }
            timeoutId = setTimeout(tick, 10000);
        };

        // la primera imagen (slideDown) se mantiene 8s antes de iniciar el ciclo normal
        timeoutId = setTimeout(tick, 8000);

        return () => clearTimeout(timeoutId);
    }, [images.length]);

    return (
        <main className="Main-inicio">
            {images.map((src, i) => {
                const isCurrent = i === indice;
                const className = isCurrent
                    ? (primeraAnimacion && i === 0 ? 'slideDown' : 'active')
                    : 'inactive';

                return (
                    <img
                        key={src}
                        src={src}
                        alt=""
                        role="presentation"
                        className={`Main-img ${className}`}
                        style={{ zIndex: isCurrent ? 2 : 1 }}
                        fetchPriority={i === 0 ? 'high' : 'low'}
                        loading={i === 0 ? 'eager' : 'lazy'}
                    />
                );
            })}

            <div className="Main-texto">
                <img src={logoSrc} alt="Mode Estudio, estudio de arquitectura en Valencia" className="Logo" width="1588" height="487" />

                <a href="/proyectos" aria-label="Ver proyectos">
                    <svg className="Icono" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <polyline points="9 6 15 12 9 18"></polyline>
                    </svg>
                </a>
            </div>
        </main>
    );
};
