import { useEffect, useRef, useState } from 'react';
import '../styles/home.css';

export const ProjectGallery = ({ proyectos }) => {
    const galeriaRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const galeria = galeriaRef.current;
        if (!galeria) return;

        const handleWheel = (e) => {
            if (window.innerWidth < 768) return;

            // En trackpads, un gesto horizontal ya llega como deltaX y el navegador
            // lo aplica de forma nativa; solo convertimos a horizontal el scroll
            // vertical de una rueda de ratón, para no pelear con el scroll nativo.
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

            e.preventDefault();
            galeria.scrollLeft += e.deltaY;
        };

        const handleScroll = () => {
            if (window.innerWidth < 768) return;

            const scrollLeft = galeria.scrollLeft;
            const scrollWidth = galeria.scrollWidth - galeria.clientWidth;
            const progress = scrollWidth > 0 ? (scrollLeft / scrollWidth) * 100 : 0;
            setScrollProgress(progress);
        };

        galeria.addEventListener('wheel', handleWheel, { passive: false });
        galeria.addEventListener('scroll', handleScroll);

        return () => {
            galeria.removeEventListener('wheel', handleWheel);
            galeria.removeEventListener('scroll', handleScroll);
        };
    }, [proyectos]);

    if (!proyectos || proyectos.length === 0) {
        return <p>No hay proyectos que mostrar</p>;
    }

    return (
        <div className="Galeria" ref={galeriaRef}>
            <ul className="Galeria-proyectos">
                {proyectos.map((proyecto, id) => (
                    <li key={proyecto.id} data-index={id} className="Galeria-li">
                        <a href={`/proyectos/${proyecto.slug}`}>
                            <div className="Galeria-contenedor">
                                <span className="Galeria-nombre">{proyecto.nombre}</span>
                                <img
                                    loading={id === 0 ? 'eager' : 'lazy'}
                                    src={proyecto.portada}
                                    alt={`Proyecto de arquitectura ${proyecto.nombre}, Mode Estudio Valencia`}
                                    className="Galeria-img"
                                    width="270"
                                    height="420"
                                />
                            </div>
                        </a>
                    </li>
                ))}
            </ul>

            <div className="scroll-indicator" aria-hidden="true">
                <div className="scroll-track">
                    <div className="scroll-thumb" style={{ width: `${Math.max(scrollProgress, 4)}%` }}></div>
                </div>
            </div>
        </div>
    );
};
