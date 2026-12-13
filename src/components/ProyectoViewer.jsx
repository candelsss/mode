import { useState } from 'react';
import { MasonryGallery } from './MasonryGallery';
import { Lightbox } from './Lightbox';

export const ProyectoViewer = ({ imagenes }) => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentId, setCurrentId] = useState(0);

    const openLightbox = (index) => {
        setCurrentId(index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => setLightboxOpen(false);

    const nextImage = () => setCurrentId((prev) => (prev + 1) % imagenes.length);
    const prevImage = () => setCurrentId((prev) => (prev - 1 + imagenes.length) % imagenes.length);

    if (!imagenes || imagenes.length === 0) {
        return <p>No hay imágenes que mostrar</p>;
    }

    return (
        <>
            <MasonryGallery images={imagenes} onImageClick={openLightbox} />

            <Lightbox
                images={imagenes}
                currentId={currentId}
                isOpen={lightboxOpen}
                closeLightbox={closeLightbox}
                nextImage={nextImage}
                prevImage={prevImage}
            />
        </>
    );
};
