import { useState, useEffect } from 'react';
import '../styles/lightbox.css';
import { useSwipeable } from 'react-swipeable';
import { IoIosClose } from 'react-icons/io';

export const Lightbox = ({ images, currentId, isOpen, closeLightbox, nextImage, prevImage }) => {
    const [visible, setVisible] = useState(isOpen);
    const [closing, setClosing] = useState(false);
    const [imgVisible, setImgVisible] = useState(true);
    const [zooming, setZooming] = useState(false);

    useEffect(() => {
        if (isOpen) setVisible(true);
    }, [isOpen]);

    const handleClose = () => {
        setClosing(true);
        setTimeout(() => {
            setClosing(false);
            setVisible(false);
            closeLightbox();
        }, 200);
    };

    const changeImage = (changeFn) => {
        setImgVisible(false);
        setZooming(true);

        setTimeout(() => {
            changeFn();
            setImgVisible(true);
        }, 300);

        setTimeout(() => setZooming(false), 500);
    };

    useEffect(() => {
        if (!visible) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') handleClose();
            else if (e.key === 'ArrowLeft') changeImage(prevImage);
            else if (e.key === 'ArrowRight') changeImage(nextImage);
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [visible, prevImage, nextImage]);

    const swipeHandlers = useSwipeable({
        onSwipedLeft: () => changeImage(nextImage),
        onSwipedRight: () => changeImage(prevImage),
        preventScrollOnSwipe: true,
        trackMouse: true,
    });

    if (!visible) return null;

    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 1024;

    return (
        <div className={`lightbox-overlay ${closing ? 'closing' : ''}`} onClick={handleClose} role="dialog" aria-modal="true">
            <div
                className={`lightbox-content ${closing ? 'closing' : ''}`}
                onClick={(e) => e.stopPropagation()}
                {...swipeHandlers}
            >
                <img
                    loading="lazy"
                    src={images[currentId]}
                    alt={`Fotografía ${currentId + 1} de ${images.length} del proyecto`}
                    className={`lightbox-img ${imgVisible ? 'visible' : ''} ${zooming ? 'zoom' : ''}`}
                />
            </div>
            {isMobile && <IoIosClose className="lightbox-close" onClick={handleClose} aria-label="Cerrar" />}
        </div>
    );
};
