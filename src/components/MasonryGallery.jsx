import { useEffect, useRef, useState } from 'react';
import '../styles/proyecto.css';

const getColumnCount = () => {
    if (typeof window === 'undefined') return 2;
    const w = window.innerWidth;
    if (w >= 768 && w <= 1024) return 3;
    return 2;
};

// Reparte las imágenes en columnas equilibrando la altura acumulada de cada
// una (estilo Pinterest), usando la relación de aspecto real de cada imagen
// en vez de limitarse al orden de llegada como hacía el `column-count` CSS.
const distribuir = (items, columnCount) => {
    const columnas = Array.from({ length: columnCount }, () => []);
    const alturas = new Array(columnCount).fill(0);

    items.forEach((item) => {
        let colMasCorta = 0;
        for (let i = 1; i < columnCount; i++) {
            if (alturas[i] < alturas[colMasCorta]) colMasCorta = i;
        }
        columnas[colMasCorta].push(item);
        alturas[colMasCorta] += 1 / item.ratio;
    });

    return columnas;
};

const cargarRatio = (src) =>
    new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img.naturalWidth / img.naturalHeight || 1);
        img.onerror = () => resolve(1);
        img.src = src;
    });

export const MasonryGallery = ({ images, onImageClick }) => {
    const [columnCount, setColumnCount] = useState(getColumnCount());
    const [columnas, setColumnas] = useState(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const onResize = () => setColumnCount(getColumnCount());
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    useEffect(() => {
        let cancelado = false;

        Promise.all(images.map(async (src, index) => ({ src, index, ratio: await cargarRatio(src) }))).then(
            (items) => {
                if (cancelado) return;
                setColumnas(distribuir(items, columnCount));
            }
        );

        return () => {
            cancelado = true;
        };
    }, [images, columnCount]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || !columnas) return;

        const items = container.querySelectorAll('.Galeria-mansory-item');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, i) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => entry.target.classList.add('visible'), i * 80);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        items.forEach((item) => observer.observe(item));

        return () => observer.disconnect();
    }, [columnas]);

    if (!columnas) {
        // reparto provisional round-robin mientras se calculan las proporciones reales
        return (
            <div className="Galeria-mansory" ref={containerRef}>
                {Array.from({ length: columnCount }, (_, col) => (
                    <div className="Galeria-mansory-col" key={col}>
                        {images
                            .filter((_, i) => i % columnCount === col)
                            .map((src, i) => (
                                <div className="Galeria-mansory-item" key={src}>
                                    <img
                                        loading="lazy"
                                        src={src}
                                        alt={`Fotografía del proyecto ${i + 1}`}
                                        className="Galeria-imgProyecto"
                                        onClick={() => onImageClick(images.indexOf(src))}
                                    />
                                </div>
                            ))}
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="Galeria-mansory" ref={containerRef}>
            {columnas.map((columna, colIndex) => (
                <div className="Galeria-mansory-col" key={colIndex}>
                    {columna.map((item) => (
                        <div className="Galeria-mansory-item" key={item.src}>
                            <img
                                loading="lazy"
                                src={item.src}
                                alt={`Fotografía ${item.index + 1} del proyecto`}
                                className="Galeria-imgProyecto"
                                onClick={() => onImageClick(item.index)}
                            />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};
